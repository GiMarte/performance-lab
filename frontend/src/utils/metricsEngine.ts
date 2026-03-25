import { INTENSITY_BANDS, TRAINING_TYPES } from "../data/workoutData";

/* ──────────────── Interfaces ──────────────── */

export interface TrainingSet {
  id?: number;
  exerciseName?: string;
  exercise?: string;
  primaryMuscle?: string;
  primary?: string;
  secondaryMuscle?: string;
  secondary?: string;
  weight: number;
  reps: number;
  rir: number;
  e1rm?: number;
  neuralImpact?: string | null;
  qualityTag?: string;
  date: string;
}

interface EnrichedSet extends TrainingSet {
  e1rm: number;
  percentE1RM: number;
  volumeMultiplier: 1 | 0.5;
}

interface MuscleMetrics {
  muscle: string;
  tonnage: number;
  totalSets: number;
  effectiveSets: number;
  setsAtFailure: number;
  failurePercentage: number;
  intensityDist: Record<string, number>;
  weightedAvgRIR: number;
  avgE1RM: number;
  distinctDays: number;
}

/* ──────────────── Funzioni su singola serie ──────────────── */

/** 1RM stimato con la formula di Epley: peso × (1 + ripetizioni / 30) */
export const calculateE1RM = (weight: number, reps: number) => {
  if (!weight || weight <= 0 || !reps || reps <= 0) return 0;
  return weight * (1 + reps / 30);
};

/** Percentuale del massimale utilizzata: peso / e1RM × 100 */
export const calculatePercentE1RM = (weight: number, e1rm: number) => {
  if (!e1rm || e1rm <= 0) return 0;
  return (weight / e1rm) * 100;
};

/**
 * Classifica una serie nel suo tipo di allenamento in base a ripetizioni, %e1RM e RIR.
 * Prima prova a trovare una corrispondenza esatta con tutte e tre le variabili.
 * Se nessuna condizione è soddisfatta, usa solo il %e1RM come fallback.
 */
export const classifyTrainingType = (reps: number, percentE1RM: number, rir: number) => {
  // Corrispondenza esatta: rep basse, carico alto, vicino al cedimento
  if (reps >= 1 && reps <= 5 && percentE1RM >= 85 && rir <= 3) {
    return TRAINING_TYPES.NEUROMUSCULAR;
  }
  if (reps >= 3 && reps <= 8 && percentE1RM >= 75 && percentE1RM <= 90) {
    return TRAINING_TYPES.HYPERTROPHY_HIGH;
  }
  if (reps >= 8 && percentE1RM >= 60 && percentE1RM <= 75 && rir >= 0 && rir <= 3) {
    return TRAINING_TYPES.HYPERTROPHY_MODERATE;
  }
  if (reps > 15 && percentE1RM < 60) {
    return TRAINING_TYPES.ENDURANCE;
  }
  // Fallback: se nessuna condizione precisa corrisponde, usa solo il carico relativo
  if (percentE1RM >= 85) return TRAINING_TYPES.NEUROMUSCULAR;
  if (percentE1RM >= 75) return TRAINING_TYPES.HYPERTROPHY_HIGH;
  if (percentE1RM >= 60) return TRAINING_TYPES.HYPERTROPHY_MODERATE;
  return TRAINING_TYPES.ENDURANCE;
};

/* ──────────────── Filtraggio per date ──────────────── */

export const filterSetsByDateRange = (sets: TrainingSet[], start: Date, end: Date) => {
  const s = new Date(start);
  s.setHours(0, 0, 0, 0);
  const e = new Date(end);
  e.setHours(23, 59, 59, 999);
  return sets.filter((set) => {
    const d = new Date(set.date);
    return d >= s && d <= e;
  });
};

/**
 * Restituisce il lunedì della settimana corrente a mezzanotte.
 * getDay() restituisce 0 per domenica — in quel caso si torna indietro di 6 giorni.
 * Per tutti gli altri giorni si torna indietro di (giorno - 1) giorni.
 */
export const getWeekStart = (date = new Date()) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

const MUSCLE_GROUP_ALIASES: Record<string, string> = {
  Pettorali: "Petto",
  Dorsali: "Schiena",
  Deltoidi: "Spalle",
};

const normalizeMuscleGroup = (muscle?: string | null) => {
  if (!muscle) return null;
  return MUSCLE_GROUP_ALIASES[muscle] || muscle;
};

const resolveIntensityBandLabel = (percentE1RM: number) => {
  if (percentE1RM < INTENSITY_BANDS[0].min) return null;
  if (percentE1RM <= INTENSITY_BANDS[0].max) return INTENSITY_BANDS[0].label;
  if (percentE1RM <= INTENSITY_BANDS[1].max) return INTENSITY_BANDS[1].label;
  if (percentE1RM <= INTENSITY_BANDS[2].max) return INTENSITY_BANDS[2].label;
  return INTENSITY_BANDS[3].label;
};

/* ──────────────── Metriche aggregate per gruppo muscolare ──────────────── */

/**
 * Calcola tutte le metriche di allenamento raggruppate per gruppo muscolare.
 *
 * Ogni serie viene contata DUE VOLTE con pesi diversi:
 *  - Muscolo primario → moltiplicatore 1.0 (contributo pieno)
 *  - Muscolo secondario → moltiplicatore 0.5 (contributo dimezzato)
 *
 * Questo riflette la realtà biomeccanica: il muscolo secondario lavora,
 * ma meno del primario. Così il tonnellaggio totale rimane accurato.
 */
export const computeMuscleGroupMetrics = (sets: TrainingSet[]): Record<string, MuscleMetrics> => {
  // Raggruppa le serie per muscolo, arricchite con e1RM e %e1RM calcolati
  const buckets: Record<string, EnrichedSet[]> = {};

  sets.forEach((set) => {
    const primary = normalizeMuscleGroup(set.primaryMuscle || set.primary);
    const secondary = normalizeMuscleGroup(set.secondaryMuscle || set.secondary);
    const e1rm = set.e1rm || calculateE1RM(set.weight, set.reps);
    const percentE1RM = calculatePercentE1RM(set.weight, e1rm);
    const enriched = { ...set, e1rm, percentE1RM };

    if (primary) {
      if (!buckets[primary]) buckets[primary] = [];
      buckets[primary].push({ ...enriched, volumeMultiplier: 1 });
    }
    if (secondary) {
      if (!buckets[secondary]) buckets[secondary] = [];
      // Il muscolo secondario riceve solo metà del credito di volume
      buckets[secondary].push({ ...enriched, volumeMultiplier: 0.5 });
    }
  });

  const result: Record<string, MuscleMetrics> = {};

  Object.entries(buckets).forEach(([muscle, muscleSets]) => {
    const tonnage = muscleSets.reduce((sum, s) => sum + s.weight * s.reps * s.volumeMultiplier, 0);
    const totalSets = muscleSets.reduce((sum, s) => sum + s.volumeMultiplier, 0);

    // Serie efficaci: devono soddisfare ENTRAMBE le condizioni — vicino al cedimento (RIR ≤ 3) E carico sufficiente (≥ 40% e1RM)
    const effectiveSets = muscleSets.reduce((sum, s) => {
      if (s.rir <= 3 && s.percentE1RM >= 40) return sum + s.volumeMultiplier;
      return sum;
    }, 0);

    // Serie al cedimento muscolare (RIR = 0, nessuna ripetizione in riserva)
    const setsAtFailure = muscleSets.reduce((sum, s) => {
      if (s.rir === 0) return sum + s.volumeMultiplier;
      return sum;
    }, 0);
    const failurePercentage = totalSets > 0 ? Math.round((setsAtFailure / totalSets) * 100) : 0;

    // Distribuzione dell'intensità nelle 4 fasce di carico (30-60%, 60-75%, 75-85%, >85%)
    const intensityDist: Record<string, number> = {};
    INTENSITY_BANDS.forEach((band) => { intensityDist[band.label] = 0; });
    muscleSets.forEach((s) => {
      const bandLabel = resolveIntensityBandLabel(s.percentE1RM);
      if (bandLabel) {
        intensityDist[bandLabel] += s.volumeMultiplier;
      }
    });

    // RIR medio ponderato per volume: non è una media semplice, ma pesata su (peso × rep × moltiplicatore)
    // Così una serie da 100kg conta più di una da 20kg nel calcolo del RIR medio
    let rirWeightedSum = 0;
    let totalWeightFactor = 0;
    muscleSets.forEach((s) => {
      const factor = s.weight * s.reps * s.volumeMultiplier;
      rirWeightedSum += s.rir * factor;
      totalWeightFactor += factor;
    });
    const weightedAvgRIR = totalWeightFactor > 0
      ? Math.round((rirWeightedSum / totalWeightFactor) * 100) / 100
      : 0;

    // e1RM medio ponderato per volume (non semplice media aritmetica)
    const avgE1RM = totalSets > 0
      ? Math.round((muscleSets.reduce((sum, s) => sum + s.e1rm * s.volumeMultiplier, 0) / totalSets) * 100) / 100
      : 0;

    // Giorni di allenamento distinti — un Set elimina automaticamente le date duplicate
    const distinctDays = new Set(muscleSets.map((s) => s.date)).size;

    result[muscle] = {
      muscle,
      tonnage,
      totalSets,
      effectiveSets,
      setsAtFailure,
      failurePercentage,
      intensityDist,
      weightedAvgRIR,
      avgE1RM,
      distinctDays,
    };
  });

  return result;
};

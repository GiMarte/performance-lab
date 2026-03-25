/*
 * Each exercise has:
 *  - name: display name
 *  - primary / secondary: muscle groups
 *  - profile: biomechanical profile (FREE_WEIGHTS | CABLES | MACHINE | BODYWEIGHT)
 *  - neuralImpact: SNC load (HIGH | MEDIUM | LOW)
 */
/* ──────────────── Interfaces ──────────────── */
export type MuscleGroup =
  | "Petto"
  | "Schiena"
  | "Quadricipiti"
  | "Femorali"
  | "Glutei"
  | "Spalle"
  | "Bicipiti"
  | "Tricipiti"
  | "Polpacci"
  | "Addominali"
  | "Avambracci"
  | "Trapezio";

export type BiomechanicalProfile =
  | "FREE_WEIGHTS"
  | "CABLES"
  | "MACHINE"
  | "BODYWEIGHT";

export interface LabeledValue {
  value: string;
  label: string;
}

export type NeuralImpact = "HIGH" | "MEDIUM" | "LOW";

export interface NeuralImpactLevel {
  value: NeuralImpact;
  label: string;
  color: string;
}

export type QualityTags =
  | "FULL_ROM"
  | "HALF_ROM_LENGTHENED"
  | "HALF_ROM_SHORTENED"
  | "DEGRADED_FORM"
  | "JOINT_DISCOMFORT";

export interface IntensityBand {
  label: string;
  min: number;
  max: number;
  color: string;
}

export interface TrainingType {
  label: string;
  description: string;
  color: string;
}

export interface Exercise {
  name: string;
  nameEn: string;
  primary: MuscleGroup;
  secondary: MuscleGroup | null;
  profile: BiomechanicalProfile;
  neuralImpact: NeuralImpact;
}

export const MUSCLE_GROUPS: MuscleGroup[] = [
  "Petto",
  "Schiena",
  "Quadricipiti",
  "Femorali",
  "Glutei",
  "Spalle",
  "Bicipiti",
  "Tricipiti",
  "Polpacci",
  "Addominali",
  "Avambracci",
  "Trapezio",
];

export const BIOMECHANICAL_PROFILES: LabeledValue[] = [
  { value: "FREE_WEIGHTS", label: "Pesi Liberi" },
  { value: "CABLES", label: "Cavi" },
  { value: "MACHINE", label: "Macchine" },
  { value: "BODYWEIGHT", label: "Corpo Libero" },
];

export const NEURAL_IMPACT_LEVELS: NeuralImpactLevel[] = [
  { value: "HIGH", label: "Alto", color: "#ef4444" },
  { value: "MEDIUM", label: "Medio", color: "#f59e0b" },
  { value: "LOW", label: "Basso", color: "#22d3ee" },
];

export const QUALITY_TAGS: LabeledValue[] = [
  { value: "FULL_ROM", label: "Full ROM" },
  { value: "HALF_ROM_LENGTHENED", label: "Half ROM in allungamento" },
  { value: "HALF_ROM_SHORTENED", label: "Half ROM in accorciamento" },
  { value: "DEGRADED_FORM", label: "Forma degradata" },
  { value: "JOINT_DISCOMFORT", label: "Fastidio articolare" },
];


export const INTENSITY_BANDS: IntensityBand[] = [
  { label: "30–60%", min: 30, max: 60, color: "#22d3ee" },
  { label: "60–75%", min: 60, max: 75, color: "#10b981" },
  { label: "75–85%", min: 75, max: 85, color: "#f59e0b" },
  { label: ">85%", min: 85, max: Infinity, color: "#ef4444" },
];

export const TRAINING_TYPES: Record<string, TrainingType> = {
  NEUROMUSCULAR: {
    label: "Forza Neuromuscolare",
    description: "1–5 rep, ≥85% 1RM, RIR 1–3",
    color: "#ef4444",
  },
  HYPERTROPHY_HIGH: {
    label: "Ipertrofia Alta Intensità",
    description: "3–8 rep, 75–90% 1RM, prossimità al cedimento",
    color: "#f59e0b",
  },
  HYPERTROPHY_MODERATE: {
    label: "Ipertrofia Moderata",
    description: "8–15+ rep, 60–75% 1RM, RIR 0–3",
    color: "#10b981",
  },
  ENDURANCE: {
    label: "Endurance / Volume",
    description: "15+ rep, <60% 1RM",
    color: "#22d3ee",
  },
};


export const EXERCISE_CATALOG: Exercise[] = [
  // ── Petto ──
  {
    name: "Panca Piana Bilanciere",
    nameEn: "Flat Barbell Bench Press",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Panca Inclinata Bilanciere",
    nameEn: "Incline Barbell Bench Press",
    primary: "Petto",
    secondary: "Spalle",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Panca Declinata Bilanciere",
    nameEn: "Decline Barbell Bench Press",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Panca Piana Manubri",
    nameEn: "Flat Dumbbell Bench Press",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Panca Inclinata Manubri",
    nameEn: "Incline Dumbbell Bench Press",
    primary: "Petto",
    secondary: "Spalle",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Chest Press",
    nameEn: "Chest Press",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Incline Chest Press Machine",
    nameEn: "Incline Chest Press Machine",
    primary: "Petto",
    secondary: "Spalle",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Decline Chest Press",
    nameEn: "Decline Chest Press",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Hammer Strength Press",
    nameEn: "Hammer Strength Press",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Dips (Petto)",
    nameEn: "Chest Dips",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "BODYWEIGHT",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Push Up",
    nameEn: "Push Up",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Push Up Zavorrato",
    nameEn: "Weighted Push Up",
    primary: "Petto",
    secondary: "Tricipiti",
    profile: "BODYWEIGHT",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Croci Manubri Panca Piana",
    nameEn: "Flat Dumbbell Fly",
    primary: "Petto",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Croci Manubri Inclinata",
    nameEn: "Incline Dumbbell Fly",
    primary: "Petto",
    secondary: "Spalle",
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Croci Cavi",
    nameEn: "Cable Fly",
    primary: "Petto",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Pectoral Machine",
    nameEn: "Pec Deck Machine",
    primary: "Petto",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },

  // ── Schiena — Tirate verticali ──
  {
    name: "Trazioni alla Sbarra",
    nameEn: "Pull Up",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "BODYWEIGHT",
    neuralImpact: "HIGH",
  },
  {
    name: "Trazioni Presa Supina",
    nameEn: "Chin Up",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "BODYWEIGHT",
    neuralImpact: "HIGH",
  },
  {
    name: "Trazioni Neutre",
    nameEn: "Neutral Grip Pull Up",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "BODYWEIGHT",
    neuralImpact: "HIGH",
  },
  {
    name: "Lat Machine",
    nameEn: "Lat Pulldown",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Lat Machine Stretta",
    nameEn: "Close Grip Lat Pulldown",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Lat Machine Unilaterale",
    nameEn: "Single Arm Lat Pulldown",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Pulldown ai Cavi",
    nameEn: "Cable Pulldown",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "CABLES",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Straight Arm Pulldown",
    nameEn: "Straight Arm Pulldown",
    primary: "Schiena",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },

  // ── Schiena — Tirate orizzontali ──
  {
    name: "Rematore Bilanciere",
    nameEn: "Barbell Row",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Rematore Manubrio",
    nameEn: "Dumbbell Row",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "T-Bar Row",
    nameEn: "T-Bar Row",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Rematore Chest Supported",
    nameEn: "Chest Supported Row",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Row Machine",
    nameEn: "Seated Row Machine",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Pulley Basso",
    nameEn: "Low Pulley Row",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "CABLES",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Inverted Row",
    nameEn: "Inverted Row",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "BODYWEIGHT",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Meadows Row",
    nameEn: "Meadows Row",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Seal Row",
    nameEn: "Seal Row",
    primary: "Schiena",
    secondary: "Bicipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },

  // ── Quadricipiti ──
  {
    name: "Squat",
    nameEn: "Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "High Bar Squat",
    nameEn: "High Bar Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Low Bar Squat",
    nameEn: "Low Bar Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Front Squat",
    nameEn: "Front Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Box Squat",
    nameEn: "Box Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Pause Squat",
    nameEn: "Pause Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Hack Squat",
    nameEn: "Hack Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "V-Squat Machine",
    nameEn: "V-Squat Machine",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Belt Squat",
    nameEn: "Belt Squat",
    primary: "Quadricipiti",
    secondary: "Femorali",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Leg Press",
    nameEn: "Leg Press",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Horizontal Leg Press",
    nameEn: "Horizontal Leg Press",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Single Leg Press",
    nameEn: "Single Leg Press",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Smith Machine Squat",
    nameEn: "Smith Machine Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Goblet Squat",
    nameEn: "Goblet Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Bulgarian Split Squat",
    nameEn: "Bulgarian Split Squat",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Walking Lunges",
    nameEn: "Walking Lunges",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Static Lunges",
    nameEn: "Static Lunges",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Reverse Lunges",
    nameEn: "Reverse Lunges",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Step Up",
    nameEn: "Step Up",
    primary: "Quadricipiti",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Sissy Squat",
    nameEn: "Sissy Squat",
    primary: "Quadricipiti",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Spanish Squat",
    nameEn: "Spanish Squat",
    primary: "Quadricipiti",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Leg Extension",
    nameEn: "Leg Extension",
    primary: "Quadricipiti",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Single Leg Extension",
    nameEn: "Single Leg Extension",
    primary: "Quadricipiti",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },

  // ── Femorali ──
  {
    name: "Stacco da Terra",
    nameEn: "Deadlift",
    primary: "Femorali",
    secondary: "Schiena",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Sumo Deadlift",
    nameEn: "Sumo Deadlift",
    primary: "Femorali",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Stacco Rumeno",
    nameEn: "Romanian Deadlift",
    primary: "Femorali",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Stiff Leg Deadlift",
    nameEn: "Stiff Leg Deadlift",
    primary: "Femorali",
    secondary: "Glutei",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Trap Bar Deadlift",
    nameEn: "Trap Bar Deadlift",
    primary: "Femorali",
    secondary: "Schiena",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Deficit Deadlift",
    nameEn: "Deficit Deadlift",
    primary: "Femorali",
    secondary: "Schiena",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Rack Pull",
    nameEn: "Rack Pull",
    primary: "Schiena",
    secondary: "Trapezio",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Good Morning",
    nameEn: "Good Morning",
    primary: "Femorali",
    secondary: "Schiena",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Nordic Curl",
    nameEn: "Nordic Curl",
    primary: "Femorali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Glute Ham Raise",
    nameEn: "Glute Ham Raise",
    primary: "Femorali",
    secondary: "Glutei",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Back Extension 45°",
    nameEn: "Back Extension 45°",
    primary: "Femorali",
    secondary: "Glutei",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Reverse Hyper",
    nameEn: "Reverse Hyper",
    primary: "Glutei",
    secondary: "Femorali",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Leg Curl Sdraiato",
    nameEn: "Lying Leg Curl",
    primary: "Femorali",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Leg Curl Seduto",
    nameEn: "Seated Leg Curl",
    primary: "Femorali",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Standing Leg Curl",
    nameEn: "Standing Leg Curl",
    primary: "Femorali",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Single Leg Curl",
    nameEn: "Single Leg Curl",
    primary: "Femorali",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },

  // ── Glutei ──
  {
    name: "Hip Thrust",
    nameEn: "Hip Thrust",
    primary: "Glutei",
    secondary: "Femorali",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Machine Hip Thrust",
    nameEn: "Machine Hip Thrust",
    primary: "Glutei",
    secondary: "Femorali",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Glute Bridge",
    nameEn: "Glute Bridge",
    primary: "Glutei",
    secondary: "Femorali",
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Cable Pull Through",
    nameEn: "Cable Pull Through",
    primary: "Glutei",
    secondary: "Femorali",
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Step Up Alto",
    nameEn: "High Step Up",
    primary: "Glutei",
    secondary: "Quadricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Curtsy Lunge",
    nameEn: "Curtsy Lunge",
    primary: "Glutei",
    secondary: "Quadricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Abductor Machine",
    nameEn: "Abductor Machine",
    primary: "Glutei",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Cable Kickback",
    nameEn: "Cable Kickback",
    primary: "Glutei",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Frog Pump",
    nameEn: "Frog Pump",
    primary: "Glutei",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },

  // ── Polpacci ──
  {
    name: "Calf Raise in Piedi",
    nameEn: "Standing Calf Raise",
    primary: "Polpacci",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Calf Raise Seduto",
    nameEn: "Seated Calf Raise",
    primary: "Polpacci",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Donkey Calf Raise",
    nameEn: "Donkey Calf Raise",
    primary: "Polpacci",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Single Leg Calf Raise",
    nameEn: "Single Leg Calf Raise",
    primary: "Polpacci",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Calf Press su Leg Press",
    nameEn: "Calf Press on Leg Press",
    primary: "Polpacci",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },

  // ── Spalle — Press ──
  {
    name: "Military Press",
    nameEn: "Military Press",
    primary: "Spalle",
    secondary: "Tricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Push Press",
    nameEn: "Push Press",
    primary: "Spalle",
    secondary: "Tricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "HIGH",
  },
  {
    name: "Lento Avanti Manubri",
    nameEn: "Seated Dumbbell Overhead Press",
    primary: "Spalle",
    secondary: "Tricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Shoulder Press Machine",
    nameEn: "Shoulder Press Machine",
    primary: "Spalle",
    secondary: "Tricipiti",
    profile: "MACHINE",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Arnold Press",
    nameEn: "Arnold Press",
    primary: "Spalle",
    secondary: "Tricipiti",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },

  // ── Spalle — Alzate frontali ──
  {
    name: "Alzate Frontali",
    nameEn: "Front Raise",
    primary: "Spalle",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Front Raise Bilanciere",
    nameEn: "Barbell Front Raise",
    primary: "Spalle",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Front Raise Cavi",
    nameEn: "Cable Front Raise",
    primary: "Spalle",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },

  // ── Spalle — Alzate laterali ──
  {
    name: "Alzate Laterali",
    nameEn: "Lateral Raise",
    primary: "Spalle",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Alzate Laterali ai Cavi",
    nameEn: "Cable Lateral Raise",
    primary: "Spalle",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Lateral Raise Machine",
    nameEn: "Lateral Raise Machine",
    primary: "Spalle",
    secondary: null,
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Alzate Laterali Inclinate",
    nameEn: "Incline Lateral Raise",
    primary: "Spalle",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },

  // ── Spalle — Deltoide posteriore ──
  {
    name: "Face Pull",
    nameEn: "Face Pull",
    primary: "Spalle",
    secondary: "Trapezio",
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Reverse Pec Deck",
    nameEn: "Reverse Pec Deck",
    primary: "Spalle",
    secondary: "Trapezio",
    profile: "MACHINE",
    neuralImpact: "LOW",
  },
  {
    name: "Rear Delt Cable Fly",
    nameEn: "Rear Delt Cable Fly",
    primary: "Spalle",
    secondary: "Trapezio",
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Alzate Posteriori Manubri",
    nameEn: "Rear Delt Dumbbell Fly",
    primary: "Spalle",
    secondary: "Trapezio",
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },

  // ── Bicipiti ──
  {
    name: "Curl Bilanciere",
    nameEn: "Barbell Curl",
    primary: "Bicipiti",
    secondary: "Avambracci",
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Curl EZ",
    nameEn: "EZ Bar Curl",
    primary: "Bicipiti",
    secondary: "Avambracci",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Curl Manubri",
    nameEn: "Dumbbell Curl",
    primary: "Bicipiti",
    secondary: "Avambracci",
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Curl su Panca Inclinata",
    nameEn: "Incline Dumbbell Curl",
    primary: "Bicipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Curl Panca Scott",
    nameEn: "Preacher Curl",
    primary: "Bicipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Spider Curl",
    nameEn: "Spider Curl",
    primary: "Bicipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Curl Cavi",
    nameEn: "Cable Curl",
    primary: "Bicipiti",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Curl Martello",
    nameEn: "Hammer Curl",
    primary: "Bicipiti",
    secondary: "Avambracci",
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Cross Body Hammer Curl",
    nameEn: "Cross Body Hammer Curl",
    primary: "Bicipiti",
    secondary: "Avambracci",
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Curl Concentrato",
    nameEn: "Concentration Curl",
    primary: "Bicipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },

  // ── Tricipiti ──
  {
    name: "French Press",
    nameEn: "French Press",
    primary: "Tricipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "French Press Manubri",
    nameEn: "Dumbbell French Press",
    primary: "Tricipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Skull Crusher",
    nameEn: "Skull Crusher",
    primary: "Tricipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Overhead Extension Manubrio",
    nameEn: "Overhead Dumbbell Extension",
    primary: "Tricipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Overhead Extension Cavo",
    nameEn: "Overhead Cable Extension",
    primary: "Tricipiti",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Pushdown Cavo",
    nameEn: "Cable Pushdown",
    primary: "Tricipiti",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Pushdown Corda",
    nameEn: "Rope Pushdown",
    primary: "Tricipiti",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Panca Stretta",
    nameEn: "Close Grip Bench Press",
    primary: "Tricipiti",
    secondary: "Petto",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Dips (Tricipiti)",
    nameEn: "Tricep Dips",
    primary: "Tricipiti",
    secondary: "Petto",
    profile: "BODYWEIGHT",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Kickback Manubrio",
    nameEn: "Dumbbell Kickback",
    primary: "Tricipiti",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },

  // ── Avambracci ──
  {
    name: "Wrist Curl",
    nameEn: "Wrist Curl",
    primary: "Avambracci",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Reverse Wrist Curl",
    nameEn: "Reverse Wrist Curl",
    primary: "Avambracci",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Plate Pinch",
    nameEn: "Plate Pinch",
    primary: "Avambracci",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Farmer Walk",
    nameEn: "Farmer Walk",
    primary: "Trapezio",
    secondary: "Avambracci",
    profile: "FREE_WEIGHTS",
    neuralImpact: "MEDIUM",
  },

  // ── Addominali ──
  {
    name: "Crunch",
    nameEn: "Crunch",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Cable Crunch",
    nameEn: "Cable Crunch",
    primary: "Addominali",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Decline Crunch",
    nameEn: "Decline Crunch",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Sit Up",
    nameEn: "Sit Up",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Leg Raise",
    nameEn: "Leg Raise",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Hanging Leg Raise",
    nameEn: "Hanging Leg Raise",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "MEDIUM",
  },
  {
    name: "Captain Chair Raise",
    nameEn: "Captain's Chair Raise",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Plank",
    nameEn: "Plank",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Side Plank",
    nameEn: "Side Plank",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Pallof Press",
    nameEn: "Pallof Press",
    primary: "Addominali",
    secondary: null,
    profile: "CABLES",
    neuralImpact: "LOW",
  },
  {
    name: "Ab Wheel",
    nameEn: "Ab Wheel",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Dead Bug",
    nameEn: "Dead Bug",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },
  {
    name: "Bird Dog",
    nameEn: "Bird Dog",
    primary: "Addominali",
    secondary: null,
    profile: "BODYWEIGHT",
    neuralImpact: "LOW",
  },

  // ── Trapezio ──
  {
    name: "Shrug Bilanciere",
    nameEn: "Barbell Shrug",
    primary: "Trapezio",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
  {
    name: "Shrug Manubri",
    nameEn: "Dumbbell Shrug",
    primary: "Trapezio",
    secondary: null,
    profile: "FREE_WEIGHTS",
    neuralImpact: "LOW",
  },
];

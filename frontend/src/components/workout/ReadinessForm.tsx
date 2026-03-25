import { useEffect, useReducer, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import api from "../../api/axios";
import { useLanguage } from "../../context/LanguageContext";
import { Heart, Moon, Zap, CheckCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ReadinessData {
  id?: number;
  date: string;
  energyScore: number;
  sleepScore: number;
  domsScore: number;
  globalScore?: number;
}

interface ReadinessFormProps {
  onComplete: (data?: ReadinessData) => void;
}

interface SliderInputProps {
  id: string;
  label: string;
  icon: LucideIcon;
  value: number;
  onChange: (value: number) => void;
  iconTone: string;
  t: (key: string) => string;
  inverted?: boolean;
  labelKey?: string;
}

interface ReadinessState {
  energy: number;
  sleep: number;
  doms: number;
  saved: boolean;
  existing: ReadinessData | null;
}

type ReadinessAction =
  | { type: "SET_ENERGY"; value: number }
  | { type: "SET_SLEEP"; value: number }
  | { type: "SET_DOMS"; value: number }
  | { type: "LOAD_EXISTING"; data: ReadinessData }
  | { type: "SAVE_SUCCESS"; data: ReadinessData };

const localDateStr = (date: Date = new Date()): string => {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const getScoreTone = (score: number): { text: string; chipBg: string } => {
  if (score >= 8) {
    return { text: "var(--bs-success)", chipBg: "rgba(34, 197, 94, 0.12)" };
  }

  if (score >= 6) {
    return { text: "#60a5fa", chipBg: "rgba(59, 130, 246, 0.12)" };
  }

  if (score >= 4) {
    return { text: "#fbbf24", chipBg: "rgba(245, 158, 11, 0.12)" };
  }

  return { text: "#f87171", chipBg: "rgba(239, 68, 68, 0.12)" };
};

const getScoreColor = (score: number): string => {
  if (score >= 8) return "#22c55e";
  if (score >= 6) return "#3b82f6";
  if (score >= 4) return "#f59e0b";
  return "#ef4444";
};

const SliderInput = ({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  iconTone,
  t,
  inverted = false,
  labelKey = "readiness.sliderLabels",
}: SliderInputProps) => {
  const colorScore = inverted ? 11 - value : value;
  const scoreTone = getScoreTone(colorScore);

  return (
    <div className="readiness-form__slider">
      <label htmlFor={id} className="form-label readiness-form__label">
        <Icon className="readiness-form__label-icon" aria-hidden="true" style={{ color: iconTone }} />
        <span>{label}</span>
      </label>

      <div className="tracker-score-field">
        <input
          id={id}
          type="range"
          min="1"
          max="10"
          value={value}
          onChange={(event) => onChange(parseInt(event.target.value, 10))}
          className="form-range tracker-score-field__range score-slider"
          style={
            {
              "--score-color": getScoreColor(colorScore),
              "--score-pct": `${(value - 1) * 11.1}%`,
            } as CSSProperties
          }
        />
        <span
          className="tracker-score-field__value readiness-form__score-value"
          style={{ color: scoreTone.text, backgroundColor: scoreTone.chipBg }}
        >
          {value}
        </span>
      </div>

      <p className="readiness-form__slider-copy">{t(`${labelKey}.${value}`)}</p>
    </div>
  );
};

const initialState: ReadinessState = {
  energy: 5,
  sleep: 5,
  doms: 5,
  saved: false,
  existing: null,
};

const reducer = (state: ReadinessState, action: ReadinessAction): ReadinessState => {
  switch (action.type) {
    case "SET_ENERGY":
      return { ...state, energy: action.value };
    case "SET_SLEEP":
      return { ...state, sleep: action.value };
    case "SET_DOMS":
      return { ...state, doms: action.value };
    case "LOAD_EXISTING":
      return {
        ...state,
        energy: action.data.energyScore,
        sleep: action.data.sleepScore,
        doms: action.data.domsScore,
        existing: action.data,
        saved: true,
      };
    case "SAVE_SUCCESS":
      return { ...state, existing: action.data, saved: true };
    default:
      return state;
  }
};

const ReadinessForm = ({ onComplete }: ReadinessFormProps) => {
  const { t } = useLanguage();
  const today = localDateStr();
  const [state, dispatch] = useReducer(reducer, initialState);
  const [saveError, setSaveError] = useState<string | null>(null);
  const { energy, sleep, doms, saved, existing } = state;
  const globalScore = Math.round(((energy + sleep + (11 - doms)) / 3) * 100) / 100;
  const summaryTone = getScoreTone(Math.round(globalScore));

  useEffect(() => {
    const fetchToday = async () => {
      try {
        const response = await api.get("/training/readiness/today");
        if (response.data && response.data.id) {
          dispatch({ type: "LOAD_EXISTING", data: response.data });
        }
      } catch {
        // No readiness entry for today is a valid state.
      }
    };

    fetchToday();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    try {
      setSaveError(null);
      const response = await api.post("/training/readiness", {
        date: today,
        energyScore: energy,
        sleepScore: sleep,
        domsScore: doms,
      });

      dispatch({ type: "SAVE_SUCCESS", data: response.data });
      onComplete(response.data);
    } catch (error: unknown) {
      console.error("Errore nel salvataggio della readiness:", error);
      setSaveError(t("setLog.saveError"));
    }
  };

  return (
    <section className="glass-card readiness-form">
      <div className="readiness-form__header">
        <h2 className="readiness-form__title">
          <Heart className="readiness-form__title-icon" aria-hidden="true" />
          <span>{t("readiness.title")}</span>
        </h2>
        <p className="readiness-form__subtitle">{t("readiness.subtitle")}</p>
      </div>

      <form onSubmit={handleSubmit} className="readiness-form__body">
        <SliderInput
          id="readiness-energy"
          label={t("readiness.energy")}
          icon={Zap}
          value={energy}
          onChange={(value: number) => dispatch({ type: "SET_ENERGY", value })}
          iconTone="#fbbf24"
          t={t}
        />
        <SliderInput
          id="readiness-sleep"
          label={t("readiness.sleepQuality")}
          icon={Moon}
          value={sleep}
          onChange={(value: number) => dispatch({ type: "SET_SLEEP", value })}
          iconTone="#8b5cf6"
          t={t}
        />
        <SliderInput
          id="readiness-doms"
          label={t("readiness.doms")}
          icon={Heart}
          value={doms}
          onChange={(value: number) => dispatch({ type: "SET_DOMS", value })}
          iconTone="#f87171"
          t={t}
          inverted
          labelKey="readiness.domsLabels"
        />

        <div className="readiness-form__summary" style={{ borderColor: `${summaryTone.text}26` }}>
          <div className="readiness-form__summary-value" style={{ color: summaryTone.text }}>
            {globalScore.toFixed(1)}
          </div>
          <div className="readiness-form__summary-label">{t("readiness.global")}</div>
        </div>

        {saveError && (
          <p className="readiness-form__feedback" role="alert">
            <span>{saveError}</span>
          </p>
        )}

        <button
          type="submit"
          className={`btn readiness-form__submit ${saved ? "readiness-form__submit--saved" : "btn-primary"}`}
        >
          {saved ? (
            <>
              <CheckCircle className="readiness-form__submit-icon" aria-hidden="true" />
              <span>{existing ? t("readiness.updated") : t("readiness.saved")}</span>
            </>
          ) : (
            <span>{t("readiness.save")}</span>
          )}
        </button>
      </form>
    </section>
  );
};

export default ReadinessForm;

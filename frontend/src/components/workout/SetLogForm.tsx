import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  EXERCISE_CATALOG,
  MUSCLE_GROUPS,
  QUALITY_TAGS,
} from "../../data/workoutData";
import { calculateE1RM } from "../../utils/metricsEngine";
import { useLanguage } from "../../context/LanguageContext";
import { Plus, Dumbbell, Target, Zap, Check, Timer, AlertTriangle } from "lucide-react";

import type { Exercise } from "../../data/workoutData";

interface SetData {
  exerciseName: string;
  primaryMuscle: string;
  secondaryMuscle: string | null;
  biomechanicalProfile: string | null;
  neuralImpact: string | null;
  weight: number;
  reps: number;
  rir: number;
  e1rm: number;
  restSeconds: number | null;
  qualityTag: string;
  date: string;
}

interface SetLogFormProps {
  onSave: (set: SetData, quantity: number) => Promise<void>;
  defaultDate?: string;
}

const localDateStr = (date: Date = new Date()): string => {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const SetLogForm = ({ onSave, defaultDate }: SetLogFormProps) => {
  const { t } = useLanguage();
  const [validated, setValidated] = useState(false);
  const [formData, setFormData] = useState({
    exercise: "",
    primary: "",
    secondary: "",
    profile: "",
    neuralImpact: "",
    weight: "",
    reps: "",
    rir: "",
    restSeconds: "",
    qualityTag: "FULL_ROM",
    date: defaultDate ?? localDateStr(),
  });
  const [quantity, setQuantity] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExerciseLabel, setSelectedExerciseLabel] = useState<string>("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const filteredExercises = useMemo(() => {
    if (!searchQuery.trim()) {
      return EXERCISE_CATALOG;
    }

    const query = searchQuery.toLowerCase();
    return EXERCISE_CATALOG.filter(
      (exercise) =>
        exercise.name.toLowerCase().includes(query) ||
        (exercise.nameEn || "").toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const e1rm = useMemo(() => {
    const weight = parseFloat(formData.weight);
    const reps = parseInt(formData.reps, 10);
    return calculateE1RM(weight, reps);
  }, [formData.weight, formData.reps]);

  const percentE1RM = useMemo(() => {
    if (!e1rm || e1rm <= 0) {
      return 0;
    }

    const weight = parseFloat(formData.weight);
    return (weight / e1rm) * 100;
  }, [formData.weight, e1rm]);

  const selectExercise = (exercise: Exercise) => {
    const exerciseLabel = exercise.nameEn || exercise.name;

    setFormData((prev) => ({
      ...prev,
      exercise: exercise.name,
      primary: exercise.primary,
      secondary: exercise.secondary || "",
      profile: exercise.profile || "",
      neuralImpact: exercise.neuralImpact || "",
    }));
    setSearchQuery(exerciseLabel);
    setSelectedExerciseLabel(exerciseLabel);
    setShowDropdown(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidated(true);

    const form = event.currentTarget;
    const hasSelectedExercise =
      Boolean(formData.exercise.trim()) &&
      Boolean(selectedExerciseLabel) &&
      searchQuery.trim() === selectedExerciseLabel;

    if (!form.checkValidity() || !hasSelectedExercise) {
      return;
    }

    const weight = parseFloat(formData.weight);
    const reps = parseInt(formData.reps, 10);
    const rir = parseInt(formData.rir, 10);

    const computedE1RM = calculateE1RM(weight, reps);

    setSaveError(null);

    try {
      await onSave(
        {
          exerciseName: formData.exercise,
          primaryMuscle: formData.primary,
          secondaryMuscle: formData.secondary || null,
          biomechanicalProfile: formData.profile || null,
          neuralImpact: formData.neuralImpact || null,
          weight,
          reps,
          rir,
          e1rm: Math.round(computedE1RM * 100) / 100,
          restSeconds: formData.restSeconds ? parseInt(formData.restSeconds, 10) : null,
          qualityTag: formData.qualityTag,
          date: formData.date,
        },
        quantity,
      );

      setFormData((prev) => ({
        ...prev,
        weight: "",
        reps: "",
        rir: "",
        restSeconds: "",
        qualityTag: "FULL_ROM",
      }));
      setSaved(true);
      setValidated(false);
      setTimeout(() => setSaved(false), 1200);
    } catch {
      setSaveError(t("setLog.saveError"));
    }
  };

  return (
    <section className="glass-card workout-form-card">
      <div className="workout-form-card__header">
        <h2 className="workout-form-card__title">
          <Plus className="workout-form-card__title-icon" aria-hidden="true" />
          <span>{t("setLog.title")}</span>
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className={`workout-form needs-validation ${validated ? "was-validated" : ""}`}
        noValidate
      >
        <div className="workout-form__field workout-form__field--search">
          <label htmlFor="exercise-search" className="form-label workout-form__label">
            {t("setLog.exercise")}
          </label>
          <input
            id="exercise-search"
            type="text"
            className={`form-control input-field workout-form__control ${validated && !formData.exercise.trim() ? "is-invalid" : ""}`}
            placeholder={t("setLog.searchPlaceholder")}
            value={searchQuery}
            onChange={(event) => {
              const { value } = event.target;
              setSearchQuery(value);
              setShowDropdown(true);

              if (!selectedExerciseLabel || value !== selectedExerciseLabel) {
                setSelectedExerciseLabel("");
                setFormData((prev) => ({
                  ...prev,
                  exercise: "",
                  primary: "",
                  secondary: "",
                  profile: "",
                  neuralImpact: "",
                }));
              }
            }}
            onFocus={() => setShowDropdown(true)}
          />
          <div className="invalid-feedback workout-form__validation-feedback">
            {t("setLog.exercise")}
          </div>

          {showDropdown && filteredExercises.length > 0 && (
            <div className="workout-form__dropdown" role="listbox" aria-label={t("setLog.exercise")}>
              {filteredExercises.map((exercise) => (
                <button
                  key={exercise.name}
                  type="button"
                  className="workout-form__dropdown-item"
                  onClick={() => selectExercise(exercise)}
                >
                  <span className="workout-form__dropdown-title">{exercise.nameEn || exercise.name}</span>
                  <span className="workout-form__dropdown-meta">{t(`workoutData.muscles.${exercise.primary}`)}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <label htmlFor="setlog-primary" className="form-label workout-form__label">
              <Target className="workout-form__label-icon" aria-hidden="true" />
              <span>{t("setLog.primaryMuscle")}</span>
            </label>
            <select
              id="setlog-primary"
              className="form-select input-field workout-form__control"
              value={formData.primary}
              onChange={(event) => setFormData({ ...formData, primary: event.target.value })}
            >
              <option value="">{t("setLog.selectOption")}</option>
              {MUSCLE_GROUPS.map((muscleGroup) => (
                <option key={muscleGroup} value={muscleGroup}>
                  {t(`workoutData.muscles.${muscleGroup}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="col-12 col-sm-6">
            <label htmlFor="setlog-secondary" className="form-label workout-form__label">
              {t("setLog.secondaryMuscle")}
            </label>
            <select
              id="setlog-secondary"
              className="form-select input-field workout-form__control"
              value={formData.secondary}
              onChange={(event) => setFormData({ ...formData, secondary: event.target.value })}
            >
              <option value="">{t("setLog.noneOption")}</option>
              {MUSCLE_GROUPS.map((muscleGroup) => (
                <option key={muscleGroup} value={muscleGroup}>
                  {t(`workoutData.muscles.${muscleGroup}`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <label htmlFor="weight-input" className="form-label workout-form__label">
              <Dumbbell className="workout-form__label-icon" aria-hidden="true" />
              <span>{t("setLog.weight")}</span>
            </label>
            <input
              id="weight-input"
              type="number"
              className="form-control input-field workout-form__control"
              required
              min="0"
              step="0.5"
              value={formData.weight}
              onChange={(event) => setFormData({ ...formData, weight: event.target.value })}
            />
            <div className="invalid-feedback workout-form__validation-feedback">{t("setLog.weight")}</div>
          </div>

          <div className="col-12 col-sm-6">
            <label htmlFor="reps-input" className="form-label workout-form__label">
              {t("setLog.reps")}
            </label>
            <input
              id="reps-input"
              type="number"
              className="form-control input-field workout-form__control"
              required
              min="1"
              value={formData.reps}
              onChange={(event) => setFormData({ ...formData, reps: event.target.value })}
            />
            <div className="invalid-feedback workout-form__validation-feedback">{t("setLog.reps")}</div>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <label htmlFor="rir-input" className="form-label workout-form__label">
              <Zap className="workout-form__label-icon" aria-hidden="true" />
              <span>RIR</span>
            </label>
            <input
              id="rir-input"
              type="number"
              className="form-control input-field workout-form__control"
              required
              min="0"
              max="10"
              value={formData.rir}
              onChange={(event) => setFormData({ ...formData, rir: event.target.value })}
            />
            <div className="invalid-feedback workout-form__validation-feedback">{t("setLog.rir")}</div>
          </div>

          <div className="col-12 col-sm-6">
            <label htmlFor="rest-input" className="form-label workout-form__label">
              <Timer className="workout-form__label-icon" aria-hidden="true" />
              <span>{t("setLog.rest")}</span>
            </label>
            <input
              id="rest-input"
              type="number"
              className="form-control input-field workout-form__control"
              min="0"
              placeholder={t("setLog.restPlaceholder")}
              value={formData.restSeconds}
              onChange={(event) => setFormData({ ...formData, restSeconds: event.target.value })}
            />
          </div>
        </div>

        <div className="workout-form__field">
          <label htmlFor="quantity-input" className="form-label workout-form__label">
            {t("setLog.setsTitle")}
          </label>
          <input
            id="quantity-input"
            type="number"
            className="form-control input-field workout-form__control"
            required
            min="1"
            max="20"
            value={quantity}
            onChange={(event) => setQuantity(Math.max(1, parseInt(event.target.value, 10) || 1))}
          />
          <div className="invalid-feedback workout-form__validation-feedback">{t("setLog.setsTitle")}</div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <label htmlFor="quality-input" className="form-label workout-form__label">
              <AlertTriangle className="workout-form__label-icon" aria-hidden="true" />
              <span>{t("setLog.quality")}</span>
            </label>
            <select
              id="quality-input"
              className="form-select input-field workout-form__control"
              value={formData.qualityTag}
              onChange={(event) => setFormData({ ...formData, qualityTag: event.target.value })}
            >
              {QUALITY_TAGS.map((qualityTag) => (
                <option key={qualityTag.value} value={qualityTag.value}>
                  {t(`workoutData.quality.${qualityTag.value || "clean"}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="col-12 col-sm-6">
            <label htmlFor="date-input" className="form-label workout-form__label">
              {t("setLog.date")}
            </label>
            <input
              id="date-input"
              type="date"
              className="form-control input-field workout-form__control"
              required
              value={formData.date}
              onChange={(event) => setFormData({ ...formData, date: event.target.value })}
            />
            <div className="invalid-feedback workout-form__validation-feedback">{t("setLog.date")}</div>
          </div>
        </div>

        {e1rm > 0 && (
          <div className="workout-form__chips" aria-live="polite">
            <span className="workout-form__chip workout-form__chip--violet">
              e1RM: {Math.round(e1rm * 10) / 10} kg
            </span>
            <span className="workout-form__chip workout-form__chip--blue">
              {percentE1RM.toFixed(1)}% e1RM
            </span>
          </div>
        )}

        {saveError && (
          <p className="workout-form__feedback workout-form__feedback--error" role="alert">
            <AlertTriangle className="workout-form__feedback-icon" aria-hidden="true" />
            <span>{saveError}</span>
          </p>
        )}

        <button
          type="submit"
          className={`btn workout-form__submit ${saved ? "workout-form__submit--saved" : "btn-primary"}`}
        >
          {saved ? (
            <>
              <Check className="workout-form__submit-icon" aria-hidden="true" />
              <span>{t("setLog.saved")}</span>
            </>
          ) : (
            <span>{quantity > 1 ? `${t("setLog.saveBtn")} x${quantity}` : t("setLog.saveBtn")}</span>
          )}
        </button>
      </form>
    </section>
  );
};

export default SetLogForm;

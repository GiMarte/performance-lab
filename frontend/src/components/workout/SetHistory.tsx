import { useMemo, useState } from "react";
import {
  calculateE1RM,
  calculatePercentE1RM,
  classifyTrainingType,
} from "../../utils/metricsEngine";
import type { TrainingSet } from "../../utils/metricsEngine";
import { TRAINING_TYPES, EXERCISE_CATALOG } from "../../data/workoutData";
import { useLanguage } from "../../context/LanguageContext";
import { Trash2, List, Timer } from "lucide-react";
import ConfirmDeleteModal from "../ConfirmDeleteModal";

interface SetHistoryProps {
  sets: TrainingSet[];
  onDelete: (id: number) => void;
}

const qualityTone = (qualityTag: string) => {
  if (qualityTag === "DEGRADED_FORM" || qualityTag === "JOINT_DISCOMFORT") {
    return "workout-history__quality--warning";
  }

  return "workout-history__quality--info";
};

const SetHistory = ({ sets, onDelete }: SetHistoryProps) => {
  const { t } = useLanguage();
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);

  const grouped = useMemo((): [string, TrainingSet[]][] => {
    const groups: Record<string, TrainingSet[]> = {};

    sets.forEach((set) => {
      if (!groups[set.date]) {
        groups[set.date] = [];
      }

      groups[set.date].push(set);
    });

    return Object.entries(groups).sort(([firstDate], [secondDate]) => secondDate.localeCompare(firstDate));
  }, [sets]);
  const showGroupHeading = grouped.length > 1;

  if (sets.length === 0) {
    return (
      <div className="glass-card workout-history__empty">
        <List className="workout-history__empty-icon" aria-hidden="true" />
        <p className="workout-history__empty-copy">{t("setHistory.empty")}</p>
      </div>
    );
  }

  return (
    <>
      <div className="workout-history">
        {grouped.map(([date, dateSets]) => (
          <section key={date} className="workout-history__group">
            {showGroupHeading && (
              <h3 className="workout-history__group-title">
                {new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </h3>
            )}

            <div className="workout-history__list">
              {dateSets.map((set) => {
                const name = set.exerciseName || set.exercise;
                const primary = set.primaryMuscle || set.primary;
                const secondary = set.secondaryMuscle || set.secondary;
                const e1rm = set.e1rm || calculateE1RM(set.weight, set.reps);
                const pctE1RM = calculatePercentE1RM(set.weight, e1rm);
                const type = classifyTrainingType(set.reps, pctE1RM, set.rir);
                const typeKey = Object.keys(TRAINING_TYPES).find((key) => TRAINING_TYPES[key] === type);
                const catalogExercise = EXERCISE_CATALOG.find((exercise) => exercise.name === name);
                const displayName = catalogExercise?.nameEn || name;
                const setWithRest = set as TrainingSet & { restSeconds?: number };

                return (
                  <article key={set.id} className="glass-card workout-history__card">
                    <div className="workout-history__card-body">
                      <span
                        className="workout-history__type-bar"
                        aria-hidden="true"
                        style={{ backgroundColor: type.color }}
                      />

                      <div className="workout-history__content">
                        <div className="workout-history__headline">
                          <h4 className="workout-history__exercise">{displayName}</h4>
                          <span
                            className="workout-history__type-chip"
                            style={{
                              color: type.color,
                              backgroundColor: `${type.color}1A`,
                              borderColor: `${type.color}33`,
                            }}
                          >
                            {typeKey ? t(`workoutData.types.${typeKey}`) : type.label}
                          </span>
                        </div>

                        <div className="workout-history__meta">
                          <span className="workout-history__meta-item workout-history__meta-item--strong">
                            {set.weight} kg x {set.reps} rep
                          </span>
                          <span className="workout-history__meta-item">RIR {set.rir}</span>
                          <span className="workout-history__meta-item">{t(`workoutData.muscles.${primary}`)}</span>
                          {secondary && (
                            <span className="workout-history__meta-item workout-history__meta-item--muted">
                              + {t(`workoutData.muscles.${secondary}`)}
                            </span>
                          )}
                          {setWithRest.restSeconds && (
                            <span className="workout-history__meta-item">
                              <Timer className="workout-history__meta-icon" aria-hidden="true" />
                              <span>{setWithRest.restSeconds}s</span>
                            </span>
                          )}
                          {set.qualityTag && set.qualityTag !== "CLEAN" && (
                            <span className={`workout-history__quality ${qualityTone(set.qualityTag)}`}>
                              {t(`workoutData.quality.${set.qualityTag}`)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(set.id ?? null)}
                      className="workout-history__delete"
                      title={t("setHistory.deleteTitle")}
                      aria-label={t("setHistory.deleteTitle")}
                    >
                      <Trash2 className="workout-history__delete-icon" aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <ConfirmDeleteModal
        open={pendingDeleteId !== null}
        onClose={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId !== null) {
            onDelete(pendingDeleteId);
          }

          setPendingDeleteId(null);
        }}
        title={t("setHistory.deleteConfirm")}
        message={t("setHistory.deleteConfirmMsg")}
        cancelLabel={t("setHistory.cancel")}
        confirmLabel={t("setHistory.deleteBtn")}
      />
    </>
  );
};

export default SetHistory;

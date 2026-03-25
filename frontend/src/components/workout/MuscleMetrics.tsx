import { useMemo, useState, lazy, Suspense } from "react";
import {
  computeMuscleGroupMetrics,
  filterSetsByDateRange,
  getWeekStart,
} from "../../utils/metricsEngine";
import type { TrainingSet } from "../../utils/metricsEngine";
import { INTENSITY_BANDS } from "../../data/workoutData";
import { useLanguage } from "../../context/LanguageContext";
import { BarChart3, Calendar, AlertTriangle } from "lucide-react";

const IntensityChart = lazy(() => import("./IntensityChart"));

type TimeFilter = "week" | "month" | "year" | "all";

const TIME_FILTERS: TimeFilter[] = ["week", "month", "year", "all"];

const MuscleMetrics = ({ sets }: { sets: TrainingSet[] }) => {
  const { t } = useLanguage();
  const locale = "en-US";
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("week");

  const filteredSets = useMemo(() => {
    const now = new Date();

    if (timeFilter === "week") {
      const start = getWeekStart(now);
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      return filterSetsByDateRange(sets, start, end);
    }

    if (timeFilter === "month") {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      end.setHours(23, 59, 59, 999);
      return filterSetsByDateRange(sets, start, end);
    }

    if (timeFilter === "year") {
      const start = new Date(now.getFullYear(), 0, 1);
      const end = new Date(now.getFullYear(), 11, 31);
      end.setHours(23, 59, 59, 999);
      return filterSetsByDateRange(sets, start, end);
    }

    return sets;
  }, [sets, timeFilter]);

  const metrics = useMemo(() => computeMuscleGroupMetrics(filteredSets), [filteredSets]);
  const muscleEntries = Object.values(metrics).sort((first, second) => second.tonnage - first.tonnage);

  return (
    <section className="training-analytics">
      <div className="training-analytics__filters">
        <div className="training-analytics__filter-label">
          <Calendar className="training-analytics__filter-icon" aria-hidden="true" />
          <span>{t("intensityChart.title")}</span>
        </div>

        <div className="training-analytics__filter-group nav" role="group" aria-label={t("intensityChart.title")}>
          {TIME_FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTimeFilter(key)}
              className={`training-analytics__filter-button btn ${timeFilter === key ? "training-analytics__filter-button--active" : ""}`}
              aria-pressed={timeFilter === key}
            >
              {t(`muscleMetrics.${key}`)}
            </button>
          ))}
        </div>
      </div>

      {muscleEntries.length === 0 ? (
        <div className="glass-card training-analytics__empty">
          <BarChart3 className="training-analytics__empty-icon" aria-hidden="true" />
          <p className="training-analytics__empty-copy">{t("muscleMetrics.empty")}</p>
        </div>
      ) : (
        <div className="training-analytics__panel">
          <Suspense fallback={null}>
            <IntensityChart metrics={metrics} />
          </Suspense>

          <div className="row g-4">
            {muscleEntries.map((muscle) => (
              <div key={muscle.muscle} className="col-12 col-xl-6">
                <article className="glass-card training-metric-card">
                  <div className="training-metric-card__header">
                    <h3 className="training-metric-card__title">{t(`workoutData.muscles.${muscle.muscle}`)}</h3>
                    {muscle.totalSets !== muscle.effectiveSets && (
                      <span className="training-metric-card__subtitle">
                        {muscle.totalSets % 1 !== 0 ? muscle.totalSets.toFixed(1) : muscle.totalSets} {t("muscleMetrics.totalSets")}
                      </span>
                    )}
                  </div>

                  <div className="row g-3 training-metric-card__stats">
                    <div className="col-4">
                      <div className="training-metric-card__stat" style={{ backgroundColor: "rgba(59, 130, 246, 0.1)" }}>
                        <div className="training-metric-card__stat-value" style={{ color: "#60a5fa" }}>
                          {muscle.tonnage.toLocaleString(locale)}
                        </div>
                        <div className="training-metric-card__stat-label">{t("muscleMetrics.tonnage")}</div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="training-metric-card__stat" style={{ backgroundColor: "rgba(34, 197, 94, 0.1)" }}>
                        <div className="training-metric-card__stat-value" style={{ color: "#4ade80" }}>
                          {muscle.effectiveSets % 1 !== 0 ? muscle.effectiveSets.toFixed(1) : muscle.effectiveSets}
                        </div>
                        <div className="training-metric-card__stat-label">{t("muscleMetrics.effectiveSets")}</div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="training-metric-card__stat" style={{ backgroundColor: "rgba(168, 85, 247, 0.1)" }}>
                        <div className="training-metric-card__stat-value" style={{ color: "#c084fc" }}>
                          {muscle.weightedAvgRIR}
                        </div>
                        <div className="training-metric-card__stat-label">{t("muscleMetrics.avgRir")}</div>
                      </div>
                    </div>
                  </div>

                  <div className="row g-3 training-metric-card__stats">
                    <div className="col-12 col-sm-6">
                      <div className="training-metric-card__stat" style={{ backgroundColor: "rgba(99, 102, 241, 0.1)" }}>
                        <div className="training-metric-card__stat-value" style={{ color: "#818cf8" }}>
                          {muscle.avgE1RM.toFixed(1)}
                        </div>
                        <div className="training-metric-card__stat-label">{t("muscleMetrics.avgE1rm")}</div>
                      </div>
                    </div>
                    <div className="col-12 col-sm-6">
                      <div
                        className={`training-metric-card__stat ${muscle.failurePercentage > 30 ? "training-metric-card__stat--danger" : "training-metric-card__stat--warning"}`}
                      >
                        <div className="training-metric-card__stat-value">
                          {muscle.setsAtFailure % 1 !== 0 ? muscle.setsAtFailure.toFixed(1) : muscle.setsAtFailure}{" "}
                          <span className="training-metric-card__stat-detail">({muscle.failurePercentage}%)</span>
                        </div>
                        <div className="training-metric-card__stat-label training-metric-card__stat-label--with-icon">
                          {muscle.failurePercentage > 30 && <AlertTriangle className="training-metric-card__alert-icon" aria-hidden="true" />}
                          <span>{t("muscleMetrics.setsAtFailure")}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="training-metric-card__distribution">
                    <p className="training-metric-card__distribution-title">{t("muscleMetrics.intensityDist")}</p>
                    <div className="training-metric-card__distribution-bar">
                      {INTENSITY_BANDS.map((band) => {
                        const count = muscle.intensityDist[band.label] || 0;
                        if (count === 0) {
                          return null;
                        }

                        const percent = (count / muscle.totalSets) * 100;
                        return (
                          <div
                            key={band.label}
                            className="training-metric-card__distribution-segment"
                            style={{ width: `${percent}%`, backgroundColor: band.color }}
                            title={`${band.label}: ${count} ${t("training.series")}`}
                          />
                        );
                      })}
                    </div>

                    <div className="training-metric-card__distribution-legend">
                      {INTENSITY_BANDS.map((band) => {
                        const count = muscle.intensityDist[band.label] || 0;
                        if (count === 0) {
                          return null;
                        }

                        return (
                          <div key={band.label} className="training-metric-card__legend-item">
                            <span className="training-metric-card__legend-dot" style={{ backgroundColor: band.color }} aria-hidden="true" />
                            <span className="training-metric-card__legend-copy">
                              {band.label}: {count % 1 !== 0 ? count.toFixed(1) : count}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default MuscleMetrics;

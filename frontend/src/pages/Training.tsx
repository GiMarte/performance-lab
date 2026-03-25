import { useState } from "react";
import useTrainingSets from "../hooks/useTrainingSets";
import ReadinessForm from "../components/workout/ReadinessForm";
import SetLogForm from "../components/workout/SetLogForm";
import SetHistory from "../components/workout/SetHistory";
import MuscleMetrics from "../components/workout/MuscleMetrics";
import ReadinessChart from "../components/workout/ReadinessChart";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import { useLanguage } from "../context/LanguageContext";
import {
  Dumbbell,
  BarChart3,
  ClipboardList,
  Trash2,
  Heart,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Tab {
  key: string;
  icon: LucideIcon;
}

const TABS: Tab[] = [
  { key: "readiness", icon: Heart },
  { key: "log", icon: ClipboardList },
  { key: "analytics", icon: BarChart3 },
];

const VALID_TABS: string[] = TABS.map((tab) => tab.key);

const localDateStr = (date: Date = new Date()): string => {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const todayStr = (): string => localDateStr();

const shiftDate = (dateStr: string, amount: number): string => {
  const date = new Date(`${dateStr}T00:00:00`);
  date.setDate(date.getDate() + amount);
  return localDateStr(date);
};

const Training = () => {
  const { sets, loading, fetchError, addSet, deleteSet, clearSets } = useTrainingSets();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>(() => {
    const saved = localStorage.getItem("training_active_tab");
    return saved && VALID_TABS.includes(saved) ? saved : "readiness";
  });
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);

  const isToday = selectedDate === todayStr();
  const selectedSets = sets.filter((set) => set.date === selectedDate);
  const formattedDate = new Date(`${selectedDate}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const handleTabChange = (key: string): void => {
    setActiveTab(key);
    localStorage.setItem("training_active_tab", key);
  };

  return (
    <div className="training-page">
      <header className="training-page__header">
        <h1 className="training-page__title">
          <Dumbbell className="training-page__title-icon" aria-hidden="true" />
          <span>{t("sidebar.nav.training")}</span>
        </h1>
        <p className="training-page__subtitle">{t("training.subtitle")}</p>
      </header>

      <section>
        <div className="training-page__toolbar-row">
          <div
            className="training-tabs nav"
            role="tablist"
            aria-label={t("training.subtitle")}
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`training-panel-${tab.key}`}
                  id={`training-tab-${tab.key}`}
                  onClick={() => handleTabChange(tab.key)}
                  className={`training-tabs__button btn ${isActive ? "training-tabs__button--active" : ""}`}
                >
                  <tab.icon className="training-tabs__icon" aria-hidden="true" />
                  <span>{t(`training.tabs.${tab.key}`)}</span>
                </button>
              );
            })}
          </div>

          {selectedSets.length > 0 && (
            <div className="training-page__selection-meta">
              <span className="training-page__selection-count">
                {selectedSets.length} {isToday ? t("training.seriesToday") : t("training.series")}
              </span>
              {activeTab === "log" && (
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(true)}
                  className="training-page__clear-button btn btn-link"
                >
                  <Trash2 className="training-page__clear-icon" aria-hidden="true" />
                  <span>{t("training.clear")}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {activeTab === "log" && (
          <div className="training-date-nav" aria-label={t("training.loggedSets")}>
            <button
              type="button"
              className="training-date-nav__button btn"
              onClick={() => setSelectedDate((date) => shiftDate(date, -1))}
              aria-label={t("training.previousDay")}
            >
              <ChevronLeft aria-hidden="true" />
            </button>

            <div className="training-date-nav__label">
              <span className="training-date-nav__date">{formattedDate}</span>
              {isToday && <span className="training-date-nav__badge">{t("training.today")}</span>}
            </div>

            <button
              type="button"
              className="training-date-nav__button btn"
              onClick={() => setSelectedDate((date) => shiftDate(date, 1))}
              disabled={isToday}
              aria-label={t("training.nextDay")}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {loading && <div className="training-page__state">{t("training.loading")}</div>}

      {!loading && fetchError && (
        <div className="training-page__alert" role="alert">
          <AlertTriangle className="training-page__alert-icon" aria-hidden="true" />
          <span>
            {t("training.fetchError")} <strong>{fetchError}</strong>
          </span>
        </div>
      )}

      {!loading && activeTab === "readiness" && (
        <section
          id="training-panel-readiness"
          role="tabpanel"
          aria-labelledby="training-tab-readiness"
          className="training-page__panel training-page__panel--readiness"
        >
          <div className="training-page__readiness-shell">
            <ReadinessForm onComplete={() => handleTabChange("log")} />
          </div>
        </section>
      )}

      {!loading && activeTab === "log" && (
        <section
          id="training-panel-log"
          role="tabpanel"
          aria-labelledby="training-tab-log"
          className="training-page__panel"
        >
          <div className="row g-4 training-page__log-grid">
            <div className="col-12 col-lg-4">
              <div className="training-page__sticky-column">
                <SetLogForm
                  key={selectedDate}
                  defaultDate={selectedDate}
                  onSave={async (set, quantity) => {
                    await addSet(set, quantity);
                  }}
                />
              </div>
            </div>

            <div className="col-12 col-lg-8">
              <div className="training-page__section-heading">
                <ClipboardList className="training-page__section-icon" aria-hidden="true" />
                <h2 className="training-page__section-title">{t("training.loggedSets")}</h2>
              </div>
              <SetHistory sets={selectedSets} onDelete={deleteSet} />
            </div>
          </div>
        </section>
      )}

      {!loading && activeTab === "analytics" && (
        <section
          id="training-panel-analytics"
          role="tabpanel"
          aria-labelledby="training-tab-analytics"
          className="training-page__panel training-page__panel--analytics"
        >
          <MuscleMetrics sets={sets} />
          <ReadinessChart />
        </section>
      )}

      <ConfirmDeleteModal
        open={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        onConfirm={() => {
          clearSets(selectedSets.map((set) => set.id).filter((id): id is number => id !== undefined));
          setShowClearConfirm(false);
        }}
        title={t("training.confirmDelete")}
        message={`${formattedDate} - ${t("training.confirmDeleteMsg").replace("{n}", String(selectedSets.length))}`}
        cancelLabel={t("training.cancel")}
        confirmLabel={t("training.deleteAll")}
      />
    </div>
  );
};

export default Training;

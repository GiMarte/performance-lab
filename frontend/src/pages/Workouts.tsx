import { useState, useEffect } from "react";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";
import { Activity, Plus, Trash2, Calendar } from "lucide-react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

interface Workout {
  id: number;
  type: string;
  durationMinutes: number;
  caloriesBurned: number;
  notes: string;
  date: string;
}

interface WorkoutFormData {
  type: string;
  durationMinutes: string;
  caloriesBurned: string;
  notes: string;
  date: string;
}

const WORKOUT_TYPES: string[] = ["Gym", "Running", "Cycling", "Swimming", "Yoga", "HIIT", "Calisthenics", "Other"];

const Workouts: React.FC = () => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const { t } = useLanguage();
  const [formData, setFormData] = useState<WorkoutFormData>({
    type: "Gym",
    durationMinutes: "",
    caloriesBurned: "",
    notes: "",
    date: new Date().toISOString().split("T")[0],
  });

  const fetchWorkouts = async () => {
    try {
      const res = await api.get("/workouts");
      setWorkouts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api.post("/workouts", formData);
      setFormData({
        type: "Gym",
        durationMinutes: "",
        caloriesBurned: "",
        notes: "",
        date: new Date().toISOString().split("T")[0],
      });
      fetchWorkouts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/workouts/${pendingDeleteId}`);
      setWorkouts(workouts.filter((w) => w.id !== pendingDeleteId));
    } catch (err) {
      console.error(err);
    } finally {
      setPendingDeleteId(null);
    }
  };

  return (
    <div className="tracker-page tracker-page--blue">
      <div className="row g-4 g-xl-5">
        <div className="col-12 col-xl-4">
          <div className="glass-card tracker-page__form-card tracker-page__sticky-column">
            <h2 className="tracker-page__section-title">
              <Plus className="tracker-page__section-icon" />
              {t("workouts.logTitle")}
            </h2>

            <form onSubmit={handleSubmit} className="tracker-form row g-3">
              <div className="col-12">
                <label htmlFor="workout-type-input" className="form-label tracker-form__label">
                  {t("workouts.type")}
                </label>
                <select
                  id="workout-type-input"
                  className="form-select input-field"
                  value={formData.type}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, type: e.target.value })}>
                  {WORKOUT_TYPES.map((wt) => (
                    <option key={wt} value={wt}>
                      {t(`workouts.types.${wt}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-sm-6">
                <label htmlFor="duration-input" className="form-label tracker-form__label">
                  {t("workouts.duration")}
                </label>
                <input
                  id="duration-input"
                  type="number"
                  className="form-control input-field"
                  required
                  min="1"
                  value={formData.durationMinutes}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, durationMinutes: e.target.value })
                  }
                />
              </div>

              <div className="col-12 col-sm-6">
                <label htmlFor="calories-input" className="form-label tracker-form__label">
                  {t("workouts.calories")}
                </label>
                <input
                  id="calories-input"
                  type="number"
                  className="form-control input-field"
                  min="0"
                  value={formData.caloriesBurned}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, caloriesBurned: e.target.value })
                  }
                />
              </div>

              <div className="col-12">
                <label htmlFor="workout-date-input" className="form-label tracker-form__label">
                  {t("workouts.date")}
                </label>
                <input
                  id="workout-date-input"
                  type="date"
                  className="form-control input-field"
                  required
                  value={formData.date}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                />
              </div>

              <div className="col-12">
                <label htmlFor="notes-input" className="form-label tracker-form__label">
                  {t("workouts.notes")}
                </label>
                <textarea
                  id="notes-input"
                  className="form-control input-field tracker-form__textarea"
                  placeholder={t("workouts.notesPlaceholder")}
                  value={formData.notes}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                />
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-primary tracker-form__submit">
                  {t("workouts.save")}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="col-12 col-xl-8">
          <h2 className="tracker-page__section-title tracker-page__section-title--spaced">
            <Activity className="tracker-page__section-icon" />
            {t("workouts.recentActivity")}
          </h2>

          {loading ? (
            <div className="tracker-page__loading">{t("workouts.loading")}</div>
          ) : workouts.length === 0 ? (
            <div className="glass-card tracker-page__empty">{t("workouts.empty")}</div>
          ) : (
            <div className="tracker-page__history-list">
              {workouts.map((workout) => (
                <div key={workout.id} className="glass-card tracker-history-card">
                  <div className="tracker-history-card__content">
                    <div className="tracker-history-card__icon-badge">
                      <Activity className="tracker-history-card__icon" />
                    </div>
                    <div className="tracker-history-card__body">
                      <h3 className="tracker-history-card__title">{workout.type}</h3>
                      <div className="tracker-history-card__meta">
                        <span className="tracker-history-card__meta-item">
                          <Calendar className="tracker-history-card__meta-icon" />
                          {workout.date}
                        </span>
                        <span className="tracker-history-card__separator">&bull;</span>
                        <span>{workout.durationMinutes} min</span>
                        {workout.caloriesBurned > 0 && (
                          <>
                            <span className="tracker-history-card__separator">&bull;</span>
                            <span>{workout.caloriesBurned} kcal</span>
                          </>
                        )}
                      </div>
                      {workout.notes && <p className="tracker-history-card__note">"{workout.notes}"</p>}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPendingDeleteId(workout.id)}
                    className="tracker-history-card__delete"
                    aria-label={t("workouts.deleteBtn")}
                    title={t("workouts.deleteBtn")}>
                    <Trash2 className="tracker-history-card__delete-icon" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmDeleteModal
        open={!!pendingDeleteId}
        onClose={() => setPendingDeleteId(null)}
        onConfirm={handleDelete}
        title={t("workouts.deleteConfirm")}
        message={t("workouts.recentActivity")}
        cancelLabel={t("workouts.cancel")}
        confirmLabel={t("workouts.deleteBtn")}
      />
    </div>
  );
};

export default Workouts;

import { useState, useEffect } from "react";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";
import { Moon, Plus, Trash2, Calendar, Star } from "lucide-react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

interface SleepEntry {
  id: number;
  hoursSlept: number;
  quality: number;
  date: string;
}

interface SleepFormData {
  hoursSlept: string;
  quality: number;
  date: string;
}

const Sleep: React.FC = () => {
  const [entries, setEntries] = useState<SleepEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const { t } = useLanguage();
  const [formData, setFormData] = useState<SleepFormData>({
    hoursSlept: "",
    quality: 5,
    date: new Date().toISOString().split("T")[0],
  });

  const fetchEntries = async () => {
    try {
      const res = await api.get("/sleep");
      setEntries(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api.post("/sleep", formData);
      setFormData({ hoursSlept: "", quality: 5, date: new Date().toISOString().split("T")[0] });
      fetchEntries();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/sleep/${pendingDeleteId}`);
      setEntries(entries.filter((e) => e.id !== pendingDeleteId));
    } catch (err) {
      console.error(err);
    } finally {
      setPendingDeleteId(null);
    }
  };

  return (
    <div className="tracker-page tracker-page--purple">
      <div className="row g-4 g-xl-5">
        <div className="col-12 col-xl-4">
          <div className="glass-card tracker-page__form-card tracker-page__sticky-column">
            <h2 className="tracker-page__section-title">
              <Plus className="tracker-page__section-icon" />
              {t("sleep.logTitle")}
            </h2>

            <form onSubmit={handleSubmit} className="tracker-form row g-3">
              <div className="col-12">
                <label htmlFor="sleep-hours-input" className="form-label tracker-form__label">
                  {t("sleep.hoursSlept")}
                </label>
                <input
                  id="sleep-hours-input"
                  type="number"
                  step="0.1"
                  className="form-control input-field"
                  required
                  min="0"
                  max="24"
                  value={formData.hoursSlept}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, hoursSlept: e.target.value })
                  }
                />
              </div>

              <div className="col-12">
                <label htmlFor="sleep-quality-input" className="form-label tracker-form__label">
                  {t("sleep.quality")}
                </label>
                <div className="tracker-score-field">
                  <input
                    id="sleep-quality-input"
                    type="range"
                    min="1"
                    max="10"
                    className="form-range tracker-score-field__range"
                    value={formData.quality}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData({
                        ...formData,
                        quality: parseInt(e.target.value),
                      })
                    }
                  />
                  <span className="tracker-score-field__value">{formData.quality}</span>
                </div>
              </div>

              <div className="col-12">
                <label htmlFor="sleep-date-input" className="form-label tracker-form__label">
                  {t("sleep.date")}
                </label>
                <input
                  id="sleep-date-input"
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
                <button type="submit" className="btn btn-primary tracker-form__submit">
                  {t("sleep.save")}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="col-12 col-xl-8">
          <h2 className="tracker-page__section-title tracker-page__section-title--spaced">
            <Moon className="tracker-page__section-icon" />
            {t("sleep.historyTitle")}
          </h2>

          {loading ? (
            <div className="tracker-page__loading">{t("sleep.loading")}</div>
          ) : entries.length === 0 ? (
            <div className="glass-card tracker-page__empty">{t("sleep.empty")}</div>
          ) : (
            <div className="tracker-page__history-list">
              {entries.map((entry) => (
                <div key={entry.id} className="glass-card tracker-history-card">
                  <div className="tracker-history-card__content">
                    <div className="tracker-history-card__icon-badge">
                      <Moon className="tracker-history-card__icon" />
                    </div>
                    <div className="tracker-history-card__body">
                      <h3 className="tracker-history-card__title">
                        {entry.hoursSlept} {t("sleep.hours")}
                      </h3>
                      <div className="tracker-history-card__meta">
                        <span className="tracker-history-card__meta-item">
                          <Calendar className="tracker-history-card__meta-icon" />
                          {entry.date}
                        </span>
                        <span className="tracker-history-card__meta-item tracker-history-card__meta-item--highlight">
                          <Star className="tracker-history-card__meta-icon tracker-history-card__meta-icon--filled" />
                          {entry.quality}/10 {t("sleep.qualityLabel")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPendingDeleteId(entry.id)}
                    className="tracker-history-card__delete"
                    aria-label={t("sleep.deleteBtn")}
                    title={t("sleep.deleteBtn")}>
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
        title={t("sleep.deleteConfirm")}
        message={t("sleep.historyTitle")}
        cancelLabel={t("sleep.cancel")}
        confirmLabel={t("sleep.deleteBtn")}
      />
    </div>
  );
};

export default Sleep;

import { useState, useEffect } from "react";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";
import { Brain, Plus, Trash2, Calendar } from "lucide-react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

interface FocusEntry {
  id: number;
  score: number;
  durationMinutes: number;
  notes: string;
  date: string;
}

interface FocusFormData {
  score: number;
  durationMinutes: string;
  notes: string;
  date: string;
}

const Focus: React.FC = () => {
  const [entries, setEntries] = useState<FocusEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FocusFormData>({
    score: 5,
    durationMinutes: "",
    notes: "",
    date: new Date().toISOString().split("T")[0],
  });

  const fetchEntries = async () => {
    try {
      const res = await api.get("/focus");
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
      await api.post("/focus", formData);
      setFormData({ score: 5, durationMinutes: "", notes: "", date: new Date().toISOString().split("T")[0] });
      fetchEntries();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/focus/${pendingDeleteId}`);
      setEntries(entries.filter((e) => e.id !== pendingDeleteId));
    } catch (err) {
      console.error(err);
    } finally {
      setPendingDeleteId(null);
    }
  };

  return (
    <div className="tracker-page tracker-page--emerald">
      <div className="row g-4 g-xl-5">
        <div className="col-12 col-xl-4">
          <div className="glass-card tracker-page__form-card tracker-page__sticky-column">
            <h2 className="tracker-page__section-title">
              <Plus className="tracker-page__section-icon" />
              {t("focus.logTitle")}
            </h2>

            <form onSubmit={handleSubmit} className="tracker-form row g-3">
              <div className="col-12">
                <label htmlFor="focus-score-input" className="form-label tracker-form__label">
                  {t("focus.score")}
                </label>
                <div className="tracker-score-field">
                  <input
                    id="focus-score-input"
                    type="range"
                    min="1"
                    max="10"
                    className="form-range tracker-score-field__range"
                    value={formData.score}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData({
                        ...formData,
                        score: parseInt(e.target.value),
                      })
                    }
                  />
                  <span className="tracker-score-field__value">{formData.score}</span>
                </div>
              </div>

              <div className="col-12">
                <label htmlFor="focus-duration-input" className="form-label tracker-form__label">
                  {t("focus.duration")}
                </label>
                <input
                  id="focus-duration-input"
                  type="number"
                  className="form-control input-field"
                  min="0"
                  placeholder={t("focus.optional")}
                  value={formData.durationMinutes}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, durationMinutes: e.target.value })
                  }
                />
              </div>

              <div className="col-12">
                <label htmlFor="focus-date-input" className="form-label tracker-form__label">
                  {t("focus.date")}
                </label>
                <input
                  id="focus-date-input"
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
                <label htmlFor="focus-notes-input" className="form-label tracker-form__label">
                  {t("focus.notes")}
                </label>
                <textarea
                  id="focus-notes-input"
                  className="form-control input-field tracker-form__textarea"
                  placeholder={t("focus.notesPlaceholder")}
                  value={formData.notes}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                />
              </div>

              <div className="col-12">
                <button type="submit" className="btn btn-primary tracker-form__submit">
                  {t("focus.save")}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="col-12 col-xl-8">
          <h2 className="tracker-page__section-title tracker-page__section-title--spaced">
            <Brain className="tracker-page__section-icon" />
            {t("focus.historyTitle")}
          </h2>

          {loading ? (
            <div className="tracker-page__loading">{t("focus.loading")}</div>
          ) : entries.length === 0 ? (
            <div className="glass-card tracker-page__empty">{t("focus.empty")}</div>
          ) : (
            <div className="tracker-page__history-list">
              {entries.map((entry) => (
                <div key={entry.id} className="glass-card tracker-history-card">
                  <div className="tracker-history-card__content">
                    <div className="tracker-history-card__icon-badge">
                      <Brain className="tracker-history-card__icon" />
                    </div>
                    <div className="tracker-history-card__body">
                      <h3 className="tracker-history-card__title">
                        {t("focus.scoreLabel")}: {entry.score}
                        <span className="tracker-history-card__value-detail">/ 10</span>
                      </h3>
                      <div className="tracker-history-card__meta">
                        <span className="tracker-history-card__meta-item">
                          <Calendar className="tracker-history-card__meta-icon" />
                          {entry.date}
                        </span>
                        {entry.durationMinutes > 0 && (
                          <span className="tracker-history-card__meta-item">
                            &bull; {entry.durationMinutes} min
                          </span>
                        )}
                      </div>
                      {entry.notes && <p className="tracker-history-card__note">"{entry.notes}"</p>}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPendingDeleteId(entry.id)}
                    className="tracker-history-card__delete"
                    aria-label={t("focus.deleteBtn")}
                    title={t("focus.deleteBtn")}>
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
        title={t("focus.deleteConfirm")}
        message={t("focus.historyTitle")}
        cancelLabel={t("focus.cancel")}
        confirmLabel={t("focus.deleteBtn")}
      />
    </div>
  );
};

export default Focus;

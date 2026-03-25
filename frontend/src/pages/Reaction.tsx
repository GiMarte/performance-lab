import { useEffect, useRef, useState } from "react";
import api from "../api/axios";
import { useLanguage } from "../context/LanguageContext";
import { Zap, Clock, RotateCcw } from "lucide-react";

type ReactionStatus = "IDLE" | "WAITING" | "READY" | "RESULT" | "ERROR";

const Reaction = () => {
  const [status, setStatus] = useState<ReactionStatus>("IDLE");
  const [ms, setMs] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const { t } = useLanguage();

  const clearPendingStart = (): void => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTest = (): void => {
    clearPendingStart();
    setStatus("WAITING");
    setMs(null);
    const delay = Math.floor(Math.random() * 3000) + 2000;

    timerRef.current = setTimeout(() => {
      setStatus("READY");
      startTimeRef.current = Date.now();
      timerRef.current = null;
    }, delay);
  };

  const handleClick = async (): Promise<void> => {
    if (status === "WAITING") {
      clearPendingStart();
      setStatus("ERROR");
    } else if (status === "READY") {
      const endTime = Date.now();
      const reactionTime = endTime - (startTimeRef.current ?? endTime);
      setMs(reactionTime);
      setStatus("RESULT");
      setHistory([reactionTime, ...history].slice(0, 5));

      try {
        await api.post("/reaction-time", {
          reactionTimeMs: reactionTime,
          date: new Date().toISOString().split("T")[0],
        });
      } catch (error: unknown) {
        console.error("Failed to save result", error);
      }
    } else {
      startTest();
    }
  };

  useEffect(() => () => clearPendingStart(), []);

  let content: React.ReactNode;
  let surfaceClass = "reaction-surface--idle";

  if (status === "IDLE") {
    content = (
      <div className="reaction-surface__content">
        <Zap className="reaction-surface__hero-icon reaction-surface__hero-icon--blue" />
        <h2 className="reaction-surface__title">{t("reaction.title")}</h2>
        <p className="reaction-surface__subtitle">{t("reaction.subtitle")}</p>
        <span className="reaction-surface__prompt">{t("reaction.clickToStart")}</span>
      </div>
    );
  } else if (status === "WAITING") {
    surfaceClass = "reaction-surface--waiting";
    content = (
      <div className="reaction-surface__content">
        <h2 className="reaction-surface__title reaction-surface__title--light reaction-surface__title--xl">
          {t("reaction.waitGreen")}
        </h2>
      </div>
    );
  } else if (status === "READY") {
    surfaceClass = "reaction-surface--ready";
    content = (
      <div className="reaction-surface__content">
        <h2 className="reaction-surface__title reaction-surface__title--light reaction-surface__title--xxl reaction-surface__title--uppercase">
          {t("reaction.click")}
        </h2>
      </div>
    );
  } else if (status === "RESULT") {
    surfaceClass = "reaction-surface--result";
    content = (
      <div className="reaction-surface__content">
        <Clock className="reaction-surface__hero-icon reaction-surface__hero-icon--blue" />
        <h2 className="stat-value reaction-surface__result">{ms} ms</h2>
        <p className="reaction-surface__subtitle">{t("reaction.tryAgain")}</p>
      </div>
    );
  } else {
    surfaceClass = "reaction-surface--error";
    content = (
      <div className="reaction-surface__content">
        <RotateCcw className="reaction-surface__hero-icon reaction-surface__hero-icon--light" />
        <h2 className="reaction-surface__title reaction-surface__title--light">{t("reaction.tooSoon")}</h2>
        <p className="reaction-surface__subtitle reaction-surface__subtitle--light">{t("reaction.tryAgain")}</p>
      </div>
    );
  }

  return (
    <div className="reaction-page">
      <div
        aria-label={t("reaction.title")}
        className={`reaction-surface ${surfaceClass}`}
        onClick={handleClick}
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            void handleClick();
          }
        }}
        role="button"
        tabIndex={0}>
        {status === "WAITING" && <div className="reaction-surface__hint">{t("reaction.dontClick")}</div>}
        {content}
      </div>

      {history.length > 0 && (
        <div className="glass-card reaction-history">
          <h3 className="reaction-history__title">{t("reaction.recentAttempts")}</h3>
          <div className="reaction-history__list">
            {history.map((time, idx) => (
              <div key={`${time}-${idx}`} className="reaction-history__item">
                <span className="reaction-history__value">{time} ms</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Reaction;

import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  Activity,
  Moon,
  Brain,
  Zap,
  ArrowUp,
  ArrowDown,
  Dumbbell,
  Weight,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface Period {
  key: string;
  days: number;
  labelKey: string;
}

type DashboardTone = "blue" | "purple" | "emerald" | "yellow" | "indigo";

interface StatCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  tone: DashboardTone;
  trend?: number | null;
}

interface RecordCardProps {
  title: string;
  value: number | string | null;
  subtext?: string;
  icon: LucideIcon;
  tone: DashboardTone;
}

interface DashboardSummary {
  avgWorkoutDuration: number | null;
  avgSleepHours: number | null;
  avgFocusScore: number | null;
  avgReactionTimeMs: number | null;
  totalTrainingSets: number | null;
  totalTonnage: number | null;
  bestReactionTimeMs: number | null;
  bestFocusScore: number | null;
  bestSleepHours: number | null;
  bestE1RM: number | null;
}

interface TrendPoint {
  date: string;
  value: number;
}

interface DashboardTrends {
  focusScore: TrendPoint[];
  sleepQuality: TrendPoint[];
  reactionTime: TrendPoint[];
}

const PERIODS: Period[] = [
  { key: "7d", days: 7, labelKey: "period7d" },
  { key: "30d", days: 30, labelKey: "period30d" },
  { key: "1y", days: 365, labelKey: "period1y" },
  { key: "all", days: 0, labelKey: "periodAll" },
];

const METRIC_TONE_CLASS_MAP: Record<DashboardTone, string> = {
  blue: "dashboard-metric-card--blue",
  purple: "dashboard-metric-card--purple",
  emerald: "dashboard-metric-card--emerald",
  yellow: "dashboard-metric-card--yellow",
  indigo: "dashboard-metric-card--indigo",
};

const RECORD_TONE_CLASS_MAP: Record<DashboardTone, string> = {
  blue: "dashboard-record-card--blue",
  purple: "dashboard-record-card--purple",
  emerald: "dashboard-record-card--emerald",
  yellow: "dashboard-record-card--yellow",
  indigo: "dashboard-record-card--indigo",
};

const StatCard = ({ title, value, subtext, icon: Icon, tone, trend }: StatCardProps) => (
  <div className={`glass-card dashboard-metric-card ${METRIC_TONE_CLASS_MAP[tone]}`}>
    <div className="dashboard-metric-card__accent" />
    <div className="dashboard-metric-card__watermark">
      <Icon className="dashboard-metric-card__watermark-icon" />
    </div>
    <div className="dashboard-metric-card__content">
      <div className="dashboard-metric-card__header">
        <h3 className="dashboard-metric-card__title">{title}</h3>
        <div className="dashboard-metric-card__icon-badge">
          <Icon className="dashboard-metric-card__icon" />
        </div>
      </div>
      <div className="dashboard-metric-card__value-row">
        <span className="stat-value dashboard-metric-card__value">{value}</span>
        {subtext && <span className="dashboard-metric-card__subtext">{subtext}</span>}
      </div>
      {trend !== undefined && trend !== null && (
        <div
          className={`dashboard-metric-card__trend ${
            trend > 0
              ? "dashboard-metric-card__trend--positive"
              : "dashboard-metric-card__trend--negative"
          }`}>
          {trend > 0 ? (
            <ArrowUp className="dashboard-metric-card__trend-icon" />
          ) : (
            <ArrowDown className="dashboard-metric-card__trend-icon" />
          )}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
  </div>
);

const RecordCard = ({ title, value, subtext, icon, tone }: RecordCardProps) => {
  const RIcon = icon;
  return (
    <div className={`glass-card dashboard-record-card ${RECORD_TONE_CLASS_MAP[tone]}`}>
      <div className="dashboard-record-card__icon-badge">
        <RIcon className="dashboard-record-card__icon" />
      </div>
      <div className="dashboard-record-card__body">
        <p className="dashboard-record-card__title">{title}</p>
        <p className="stat-value dashboard-record-card__value">
          {value != null ? value : "-"}
          {value != null && subtext && (
            <span className="dashboard-record-card__subtext stat-value">{subtext}</span>
          )}
        </p>
      </div>
    </div>
  );
};

const mergeTrends = (
  focusPoints: TrendPoint[] = [],
  sleepPoints: TrendPoint[] = [],
): { date: string; focus?: number; sleep?: number }[] => {
  const byDate = new Map<string, { date: string; focus?: number; sleep?: number }>();

  for (const point of focusPoints) {
    byDate.set(point.date, { date: point.date, focus: point.value });
  }

  for (const point of sleepPoints) {
    const existing = byDate.get(point.date) ?? { date: point.date };
    byDate.set(point.date, { ...existing, sleep: point.value });
  }

  return Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));
};

const Dashboard = () => {
  const { t } = useLanguage();
  const [selectedPeriod, setSelectedPeriod] = useState<string>("7d");
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [trends, setTrends] = useState<DashboardTrends | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const currentPeriod = PERIODS.find((p) => p.key === selectedPeriod)!;

  const fetchData = useCallback(async (days: number, signal: AbortSignal) => {
    setLoading(true);

    try {
      const trendDays = days === 0 ? 365 : days;
      const [summaryRes, trendsRes] = await Promise.all([
        api.get(`/dashboard/summary?days=${days}`, { signal }),
        api.get(`/dashboard/trends?days=${trendDays}`, { signal }),
      ]);

      setSummary(summaryRes.data);
      setTrends(trendsRes.data);
    } catch (error: unknown) {
      const err = error as { code?: string };
      if (err.code !== "ERR_CANCELED") {
        console.error("Failed to fetch dashboard data", error);
      }
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void fetchData(currentPeriod.days, controller.signal);
    return () => controller.abort();
  }, [currentPeriod.days, fetchData]);

  const fmt = (val: number | null | undefined, decimals: number = 1): string =>
    val !== null && val !== undefined ? Number(val).toFixed(decimals) : "-";

  return (
    <div className="dashboard-page">
      <header className="dashboard-page__header">
        <h1 className="dashboard-page__title text-gradient">{t("dashboard.title")}</h1>
        <p className="dashboard-page__subtitle">{t("dashboard.subtitle")}</p>
      </header>

      <div className="dashboard-periods" role="group" aria-label={t("dashboard.title")}>
        {PERIODS.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setSelectedPeriod(p.key)}
            className={`dashboard-periods__button ${
              selectedPeriod === p.key ? "dashboard-periods__button--active" : ""
            }`}>
            {t(`dashboard.${p.labelKey}`)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="dashboard-page__loading">{t("dashboard.loading")}</div>
      ) : (
        <>
          <div className="row g-4">
            <div className="col-12 col-sm-6 col-lg-4 col-xxl-2">
              <StatCard
                title={t("dashboard.avgWorkout")}
                value={summary?.avgWorkoutDuration ? Math.round(summary.avgWorkoutDuration) : "-"}
                subtext={t("dashboard.min")}
                icon={Activity}
                tone="blue"
              />
            </div>
            <div className="col-12 col-sm-6 col-lg-4 col-xxl-2">
              <StatCard
                title={t("dashboard.avgSleep")}
                value={fmt(summary?.avgSleepHours)}
                subtext={t("dashboard.hours")}
                icon={Moon}
                tone="purple"
              />
            </div>
            <div className="col-12 col-sm-6 col-lg-4 col-xxl-2">
              <StatCard
                title={t("dashboard.avgFocus")}
                value={fmt(summary?.avgFocusScore)}
                subtext="/ 10"
                icon={Brain}
                tone="emerald"
              />
            </div>
            <div className="col-12 col-sm-6 col-lg-4 col-xxl-2">
              <StatCard
                title={t("dashboard.reactionTime")}
                value={summary?.avgReactionTimeMs ? Math.round(summary.avgReactionTimeMs) : "-"}
                subtext={t("dashboard.ms")}
                icon={Zap}
                tone="yellow"
              />
            </div>
            <div className="col-12 col-sm-6 col-lg-4 col-xxl-2">
              <StatCard
                title={t("dashboard.totalSets")}
                value={summary?.totalTrainingSets ?? "-"}
                icon={Dumbbell}
                tone="blue"
              />
            </div>
            <div className="col-12 col-sm-6 col-lg-4 col-xxl-2">
              <StatCard
                title={t("dashboard.totalTonnage")}
                value={summary?.totalTonnage ? Math.round(summary.totalTonnage).toLocaleString() : "-"}
                subtext={t("dashboard.kg")}
                icon={Weight}
                tone="indigo"
              />
            </div>
          </div>

          <div className="row g-4">
            <div className="col-12 col-xl-6">
              <div className="glass-card dashboard-chart-card">
                <h3 className="dashboard-chart-card__title">{t("dashboard.focusSleepChart")}</h3>
                <div className="dashboard-chart-card__body">
                  <div className="dynamic-height" style={{ ["--chart-height" as string]: "16rem" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mergeTrends(trends?.focusScore, trends?.sleepQuality)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickFormatter={(s: string) => s.slice(5)} />
                        <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 10]} />
                        <Tooltip
                          contentStyle={{ backgroundColor: "#1e293b", border: "none", borderRadius: "8px" }}
                          itemStyle={{ color: "#fff" }}
                        />
                        <Legend wrapperStyle={{ fontSize: "12px" }} />
                        <Line
                          type="monotone"
                          dataKey="focus"
                          stroke="#10b981"
                          strokeWidth={2}
                          dot={{ r: 3 }}
                          activeDot={{ r: 5 }}
                          name={t("sidebar.nav.focus")}
                        />
                        <Line
                          type="monotone"
                          dataKey="sleep"
                          stroke="#8b5cf6"
                          strokeWidth={2}
                          dot={{ r: 3 }}
                          activeDot={{ r: 5 }}
                          name={t("sidebar.nav.sleep")}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-xl-6">
              <div className="glass-card dashboard-chart-card">
                <h3 className="dashboard-chart-card__title">{t("dashboard.reactionChart")}</h3>
                <div className="dashboard-chart-card__body">
                  <div className="dynamic-height" style={{ ["--chart-height" as string]: "16rem" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trends?.reactionTime}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickFormatter={(s: string) => s.slice(5)} />
                        <YAxis stroke="#94a3b8" fontSize={12} domain={["auto", "auto"]} />
                        <Tooltip
                          contentStyle={{ backgroundColor: "#1e293b", border: "none", borderRadius: "8px" }}
                          itemStyle={{ color: "#fff" }}
                        />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#f59e0b"
                          strokeWidth={2}
                          dot={{ r: 3 }}
                          activeDot={{ r: 5 }}
                          name={t("dashboard.ms")}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <section className="dashboard-page__records">
            <h2 className="dashboard-page__section-title">
              <Trophy className="dashboard-page__section-icon" />
              {t("dashboard.recordsTitle")}
            </h2>
            <div className="row g-4">
              <div className="col-12 col-md-6 col-xl-3">
                <RecordCard
                  title={t("dashboard.bestReaction")}
                  value={summary?.bestReactionTimeMs ?? null}
                  subtext={t("dashboard.ms")}
                  icon={Zap}
                  tone="yellow"
                />
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <RecordCard
                  title={t("dashboard.bestFocus")}
                  value={summary?.bestFocusScore ?? null}
                  subtext="/ 10"
                  icon={Brain}
                  tone="emerald"
                />
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <RecordCard
                  title={t("dashboard.bestSleep")}
                  value={summary?.bestSleepHours ? Number(summary.bestSleepHours).toFixed(1) : null}
                  subtext={t("dashboard.hours")}
                  icon={Moon}
                  tone="purple"
                />
              </div>
              <div className="col-12 col-md-6 col-xl-3">
                <RecordCard
                  title={t("dashboard.bestE1rm")}
                  value={summary?.bestE1RM ? Math.round(summary.bestE1RM) : null}
                  subtext={t("dashboard.kg")}
                  icon={Dumbbell}
                  tone="blue"
                />
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Dashboard;

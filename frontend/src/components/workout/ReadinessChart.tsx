import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import useReadiness from "../../hooks/useReadiness";
import { useLanguage } from "../../context/LanguageContext";
import { Heart, AlertTriangle } from "lucide-react";

const formatDate = (dateStr: string): string => {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

const ReadinessChart = () => {
  const { t } = useLanguage();
  const { entries, loading, error } = useReadiness();

  const chartData = entries.map((entry) => ({
    date: formatDate(entry.date),
    [t("readinessChart.energy")]: entry.energyScore,
    [t("readinessChart.sleep")]: entry.sleepScore,
    [t("readinessChart.doms")]: entry.domsScore,
    [t("readinessChart.global")]: entry.globalScore,
  }));

  if (loading) {
    return <div className="glass-card workout-chart-card workout-chart-card--state">{t("readinessChart.loading")}</div>;
  }

  if (error) {
    return (
      <div className="glass-card workout-chart-card workout-chart-card--state workout-chart-card--error" role="alert">
        <AlertTriangle className="workout-chart-card__state-icon" aria-hidden="true" />
        <span>{error}</span>
      </div>
    );
  }

  if (entries.length === 0) {
    return <div className="glass-card workout-chart-card workout-chart-card--state">{t("readinessChart.empty")}</div>;
  }

  return (
    <section className="glass-card workout-chart-card">
      <div className="workout-chart-card__header">
        <h2 className="workout-chart-card__title">
          <Heart className="workout-chart-card__title-icon" aria-hidden="true" />
          <span>{t("readinessChart.title")}</span>
        </h2>
      </div>

      <div className="workout-chart-card__canvas">
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fill: "#9ca3af", fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis
              domain={[1, 10]}
              ticks={[2, 4, 6, 8, 10]}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--bg-dropdown)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "13px", paddingTop: "16px" }} />
            <Line type="monotone" dataKey={t("readinessChart.energy")} stroke="#f59e0b" strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
            <Line type="monotone" dataKey={t("readinessChart.sleep")} stroke="#8b5cf6" strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
            <Line type="monotone" dataKey={t("readinessChart.doms")} stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
            <Line
              type="monotone"
              dataKey={t("readinessChart.global")}
              stroke="#22c55e"
              strokeWidth={2.5}
              strokeDasharray="5 3"
              dot={false}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="row g-3 workout-chart-card__summary">
        {[
          {
            label: t("readinessChart.energy"),
            value: entries.at(-1)?.energyScore,
            tone: "#f59e0b",
          },
          {
            label: t("readinessChart.sleep"),
            value: entries.at(-1)?.sleepScore,
            tone: "#8b5cf6",
          },
          {
            label: t("readinessChart.doms"),
            value: entries.at(-1)?.domsScore,
            tone: "#ef4444",
          },
          {
            label: t("readinessChart.global"),
            value: entries.at(-1)?.globalScore,
            tone: "#22c55e",
          },
        ].map(({ label, value, tone }) => (
          <div key={label} className="col-6 col-lg-3">
            <div className="workout-chart-card__metric" style={{ backgroundColor: `${tone}14`, borderColor: `${tone}26` }}>
              <div className="workout-chart-card__metric-value" style={{ color: tone }}>
                {value?.toFixed(1) ?? "-"}
              </div>
              <div className="workout-chart-card__metric-label">{label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReadinessChart;

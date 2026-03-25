import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { CSSProperties } from "react";
import { INTENSITY_BANDS } from "../../data/workoutData";
import { useLanguage } from "../../context/LanguageContext";

interface IntensityChartProps {
  metrics: Record<string, {
    muscle: string;
    intensityDist: Record<string, number>;
  }>;
}

const IntensityChart = ({ metrics }: IntensityChartProps) => {
  const { t } = useLanguage();

  const data = Object.values(metrics).map((metric) => {
    const entry: Record<string, string | number> = { muscle: t(`workoutData.muscles.${metric.muscle}`) };
    INTENSITY_BANDS.forEach((band) => {
      entry[band.label] = metric.intensityDist[band.label] || 0;
    });
    return entry;
  });

  if (data.length === 0) {
    return <div className="glass-card workout-chart-card workout-chart-card--state">{t("intensityChart.empty")}</div>;
  }

  return (
    <section className="glass-card workout-chart-card mb-5 mt-0">
      <div className="workout-chart-card__header">
        <h3 className="workout-chart-card__title">{t("intensityChart.title")}</h3>
      </div>

      <div
        className="dynamic-height workout-chart-card__canvas"
        style={{ "--chart-height": `${Math.max(288, data.length * 44)}px` } as CSSProperties}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
            <XAxis
              type="number"
              stroke="#94a3b8"
              fontSize={12}
              tickFormatter={(value: number) => (value % 1 === 0 ? String(value) : value.toFixed(1))}
            />
            <YAxis type="category" dataKey="muscle" stroke="#94a3b8" fontSize={11} width={90} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid rgba(148,163,184,0.15)",
                borderRadius: "10px",
              }}
              itemStyle={{ color: "#fff", fontSize: 12 }}
              cursor={{ fill: "rgba(255,255,255,0.03)" }}
            />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: "12px" }} />
            {INTENSITY_BANDS.map((band) => (
              <Bar key={band.label} dataKey={band.label} stackId="intensity" fill={band.color} radius={[0, 0, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default IntensityChart;

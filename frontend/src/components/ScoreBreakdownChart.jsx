import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";

const LABELS = {
  cgpa: "CGPA",
  attendance: "Attendance",
  study: "Study",
  preparation: "Preparation",
  assignment: "Assignments",
};

const COLORS = {
  cgpa: "#818CF8",
  attendance: "#10B981",
  study: "#F59E0B",
  preparation: "#6366F1",
  assignment: "#FB7185",
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card-strong px-3 py-2 text-xs">
        <div className="font-semibold text-slate-200">{payload[0].payload.subject}</div>
        <div className="text-indigo-400">{payload[0].value.toFixed(1)} / 100</div>
      </div>
    );
  }
  return null;
};

export default function ScoreBreakdownChart({ componentScores, weights }) {
  const data = Object.entries(componentScores).map(([key, val]) => ({
    subject: LABELS[key] || key,
    score: val,
    fullMark: 100,
    weight: Math.round(weights[key] * 100),
  }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-5"
    >
      <div className="text-sm font-semibold text-slate-300 mb-1">Performance Radar</div>
      <div className="text-xs text-slate-500 mb-4">Score across each academic dimension</div>

      <ResponsiveContainer width="100%" height={220}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
          <PolarGrid stroke="rgba(99,102,241,0.15)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "Inter" }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: "#475569", fontSize: 9 }}
            tickCount={4}
          />
          <Radar
            name="Score"
            dataKey="score"
            stroke="#6366F1"
            fill="#6366F1"
            fillOpacity={0.18}
            strokeWidth={2}
            dot={{ r: 4, fill: "#6366F1", strokeWidth: 0 }}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>

      {/* Weight legend */}
      <div className="flex flex-wrap gap-2 mt-3 justify-center">
        {Object.entries(componentScores).map(([key, val]) => (
          <div
            key={key}
            className="flex items-center gap-1.5 text-xs"
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: COLORS[key] }}
            />
            <span className="text-slate-400">{LABELS[key]}</span>
            <span className="font-semibold" style={{ color: COLORS[key] }}>
              {val.toFixed(0)}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

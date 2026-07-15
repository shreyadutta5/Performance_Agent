import { motion } from "framer-motion";
import { Activity, Shield, Target, Brain } from "lucide-react";
import { getRiskColor } from "../lib/utils";

const CARDS = [
  { key: "overall_performance", label: "Overall Performance", icon: Activity, color: "#6366F1" },
  { key: "academic_discipline", label: "Academic Discipline", icon: Target, color: "#10B981" },
  { key: "consistency", label: "Consistency", icon: Brain, color: "#F59E0B" },
  { key: "risk_level", label: "Risk Level", icon: Shield, isRisk: true },
];

function capitalize(s) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function AnalysisCards({ analysis }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {CARDS.map((card, idx) => {
        const Icon = card.icon;
        const value = analysis[card.key];
        const riskCfg = card.isRisk ? getRiskColor(value) : null;
        const color = card.isRisk ? riskCfg.hex : card.color;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + idx * 0.08, duration: 0.4 }}
            className="glass-card p-4"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-2.5"
              style={{ background: `${color}20` }}
            >
              <Icon size={15} style={{ color }} />
            </div>
            <div className="text-xs text-slate-500 mb-1 leading-tight">{card.label}</div>
            <div
              className="text-sm font-bold leading-snug"
              style={{ color }}
            >
              {capitalize(value)}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

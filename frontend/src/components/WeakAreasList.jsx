import { motion } from "framer-motion";
import { AlertTriangle, AlertCircle, Info, CheckCircle2 } from "lucide-react";
import { getSeverityLabel } from "../lib/utils";

const SEVERITY_CONFIG = {
  3: {
    icon: AlertTriangle,
    className: "severity-badge-3",
    barColor: "#F43F5E",
    bgColor: "rgba(244,63,94,0.06)",
    borderColor: "rgba(244,63,94,0.2)",
  },
  2: {
    icon: AlertCircle,
    className: "severity-badge-2",
    barColor: "#F59E0B",
    bgColor: "rgba(245,158,11,0.06)",
    borderColor: "rgba(245,158,11,0.2)",
  },
  1: {
    icon: Info,
    className: "severity-badge-1",
    barColor: "#818CF8",
    bgColor: "rgba(129,140,248,0.06)",
    borderColor: "rgba(129,140,248,0.2)",
  },
};

export default function WeakAreasList({ weakAreas }) {
  if (!weakAreas || weakAreas.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card p-6 flex flex-col items-center text-center gap-3"
      >
        <CheckCircle2 size={36} className="text-emerald-400" />
        <div className="text-slate-200 font-semibold">No Weak Areas Detected</div>
        <div className="text-slate-500 text-sm">
          You're performing well across all tracked dimensions. Keep it up!
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {weakAreas.map((area, idx) => {
        const cfg = SEVERITY_CONFIG[area.severity] || SEVERITY_CONFIG[1];
        const Icon = cfg.icon;

        return (
          <motion.div
            key={area.code}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.4 }}
            className="rounded-xl p-4"
            style={{
              background: cfg.bgColor,
              border: `1px solid ${cfg.borderColor}`,
            }}
          >
            <div className="flex items-start gap-3">
              <div
                className="mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${cfg.barColor}20` }}
              >
                <Icon size={14} style={{ color: cfg.barColor }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="text-sm font-semibold text-slate-200">{area.label}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${cfg.className}`}
                  >
                    {getSeverityLabel(area.severity)}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{area.why}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

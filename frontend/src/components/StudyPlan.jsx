import { motion } from "framer-motion";
import { Coffee, BookOpen, Dumbbell, Moon, UtensilsCrossed, Brain, ClipboardCheck, RotateCcw } from "lucide-react";

const ACTIVITY_CONFIG = {
  default: { icon: BookOpen, color: "#818CF8", bg: "rgba(129,140,248,0.12)" },
  Revision: { icon: RotateCcw, color: "#10B981", bg: "rgba(16,185,129,0.12)" },
  "Core Subject Practice": { icon: Brain, color: "#6366F1", bg: "rgba(99,102,241,0.12)" },
  "Secondary Subject Study": { icon: BookOpen, color: "#818CF8", bg: "rgba(129,140,248,0.12)" },
  Break: { icon: Coffee, color: "#F59E0B", bg: "rgba(245,158,11,0.12)" },
  Lunch: { icon: UtensilsCrossed, color: "#FB7185", bg: "rgba(251,113,133,0.12)" },
  Assignments: { icon: ClipboardCheck, color: "#34D399", bg: "rgba(52,211,153,0.12)" },
  "Mock Quiz": { icon: Dumbbell, color: "#F59E0B", bg: "rgba(245,158,11,0.12)" },
};

function getConfig(activity) {
  for (const key of Object.keys(ACTIVITY_CONFIG)) {
    if (key !== "default" && activity.includes(key)) return ACTIVITY_CONFIG[key];
  }
  return ACTIVITY_CONFIG.default;
}

function duration(start, end) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  const mins = (eh * 60 + em) - (sh * 60 + sm);
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  }
  return `${mins}m`;
}

export default function StudyPlan({ plan }) {
  if (!plan || plan.length === 0) return null;

  return (
    <div className="relative">
      {/* Vertical timeline line */}
      <div className="absolute left-[30px] top-4 bottom-4 w-px bg-gradient-to-b from-indigo-500/30 via-indigo-500/15 to-transparent" />

      <div className="flex flex-col gap-3">
        {plan.map((slot, idx) => {
          const cfg = getConfig(slot.activity);
          const Icon = cfg.icon;
          const dur = duration(slot.start, slot.end);

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.07, duration: 0.4 }}
              className="flex items-start gap-4 pl-1"
            >
              {/* Icon node */}
              <div
                className="relative z-10 w-[42px] h-[42px] rounded-xl flex items-center justify-center shrink-0"
                style={{ background: cfg.bg, border: `1px solid ${cfg.color}30` }}
              >
                <Icon size={15} style={{ color: cfg.color }} />
              </div>

              {/* Content */}
              <div className="flex-1 glass-card p-3 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-200 truncate">
                      {slot.activity}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {slot.start} — {slot.end}
                    </div>
                  </div>
                  <div
                    className="text-xs font-medium px-2 py-0.5 rounded-full shrink-0"
                    style={{
                      background: `${cfg.color}15`,
                      color: cfg.color,
                    }}
                  >
                    {dur}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

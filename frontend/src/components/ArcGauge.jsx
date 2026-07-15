import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { getScoreColor } from "../lib/utils";

export default function ArcGauge({ score }) {
  const radius = 90;
  const circumference = Math.PI * radius; // half circle = π*r ≈ 282.7
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const scoreColor = getScoreColor(score);

  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const displayRef = useRef(null);

  useEffect(() => {
    const controls = animate(count, score, {
      duration: 1.6,
      ease: [0.4, 0, 0.2, 1],
    });
    return controls.stop;
  }, [score]);

  // Gradient stops for arc color
  const gradientId = "arcGradient";

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg width="220" height="130" viewBox="0 0 220 130">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F43F5E" />
              <stop offset="40%" stopColor="#F59E0B" />
              <stop offset="70%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>

          {/* Background track */}
          <path
            d="M 15 120 A 90 90 0 0 1 205 120"
            fill="none"
            stroke="rgba(71,85,105,0.4)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Animated fill */}
          <motion.path
            d="M 15 120 A 90 90 0 0 1 205 120"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
          />

          {/* Tick marks */}
          {[0, 25, 50, 75, 100].map((tick) => {
            const angle = -180 + (tick / 100) * 180;
            const rad = (angle * Math.PI) / 180;
            const cx = 110 + 90 * Math.cos(rad);
            const cy = 120 + 90 * Math.sin(rad);
            return (
              <circle
                key={tick}
                cx={cx}
                cy={cy}
                r="3"
                fill="rgba(148,163,184,0.5)"
              />
            );
          })}
        </svg>

        {/* Score display in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
          <div className={`text-5xl font-display font-bold ${scoreColor.text}`}>
            <motion.span>{rounded}</motion.span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5 uppercase tracking-widest font-medium">
            Health Score
          </div>
        </div>
      </div>

      {/* Classification badge */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="mt-3 px-4 py-1.5 rounded-full text-sm font-semibold"
        style={{
          background: `${scoreColor.hex}20`,
          border: `1px solid ${scoreColor.hex}50`,
          color: scoreColor.hex,
        }}
      >
        {scoreColor.label}
      </motion.div>
    </div>
  );
}

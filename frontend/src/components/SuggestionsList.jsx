import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

export default function SuggestionsList({ suggestions }) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {suggestions.map((s, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1, duration: 0.4 }}
          className="glass-card p-4 flex gap-3 items-start group hover:border-indigo-500/30 transition-colors"
        >
          <div className="mt-0.5 w-7 h-7 rounded-lg bg-indigo-500/15 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/25 transition-colors">
            <Lightbulb size={13} className="text-indigo-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                Tip {idx + 1}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{s}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

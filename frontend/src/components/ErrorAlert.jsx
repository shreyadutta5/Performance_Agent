import { motion } from "framer-motion";
import { XCircle, X } from "lucide-react";

export default function ErrorAlert({ message, onDismiss }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="rounded-xl p-4 flex items-start gap-3 mb-4"
      style={{
        background: "rgba(244,63,94,0.08)",
        border: "1px solid rgba(244,63,94,0.25)",
      }}
    >
      <XCircle size={18} className="text-rose-400 shrink-0 mt-0.5" />
      <div className="flex-1 text-sm text-slate-300">{message}</div>
      {onDismiss && (
        <button onClick={onDismiss} className="text-slate-500 hover:text-slate-300 transition-colors">
          <X size={16} />
        </button>
      )}
    </motion.div>
  );
}

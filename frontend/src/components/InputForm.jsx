import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Loader2, ChevronRight, BookOpen, Calendar, Clock, CheckCircle2, TrendingUp } from "lucide-react";

const FIELDS = [
  {
    key: "cgpa",
    label: "CGPA",
    icon: TrendingUp,
    description: "Your current GPA on a 10-point scale",
    min: 0,
    max: 10,
    step: 0.1,
    unit: "/ 10",
    defaultVal: 7.5,
    color: "#818CF8",
  },
  {
    key: "attendance",
    label: "Attendance",
    icon: Calendar,
    description: "Average class attendance percentage",
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
    defaultVal: 75,
    color: "#10B981",
  },
  {
    key: "study_hours",
    label: "Daily Study Hours",
    icon: Clock,
    description: "Hours spent self-studying outside class per day",
    min: 0,
    max: 12,
    step: 0.5,
    unit: "hrs/day",
    defaultVal: 2,
    color: "#F59E0B",
  },
  {
    key: "prep_days",
    label: "Exam Prep Lead Time",
    icon: BookOpen,
    description: "Days before an exam you typically start preparing",
    min: 0,
    max: 30,
    step: 1,
    unit: "days",
    defaultVal: 7,
    color: "#6366F1",
  },
  {
    key: "assignment_completion",
    label: "Assignment Completion",
    icon: CheckCircle2,
    description: "Percentage of assignments submitted on time",
    min: 0,
    max: 100,
    step: 1,
    unit: "%",
    defaultVal: 80,
    color: "#FB7185",
  },
];

export default function InputForm({ onSubmit, loading }) {
  const [values, setValues] = useState({
    cgpa: 7.5,
    attendance: 75,
    study_hours: 2,
    prep_days: 7,
    assignment_completion: 80,
  });

  const handleSlider = (key, val) => {
    setValues((prev) => ({ ...prev, [key]: parseFloat(val) }));
  };

  const handleNumber = (key, val, min, max, step) => {
    let n = parseFloat(val);
    if (isNaN(n)) n = min;
    n = Math.max(min, Math.min(max, n));
    // Round to step precision
    const decimals = step < 1 ? 1 : 0;
    n = parseFloat(n.toFixed(decimals));
    setValues((prev) => ({ ...prev, [key]: n }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-5"
    >
      {FIELDS.map((field, idx) => {
        const Icon = field.icon;
        const pct = ((values[field.key] - field.min) / (field.max - field.min)) * 100;

        return (
          <motion.div
            key={field.key}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.4 }}
            className="glass-card p-4 group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: `${field.color}20` }}
                >
                  <Icon size={14} style={{ color: field.color }} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-200">{field.label}</div>
                  <div className="text-xs text-slate-500">{field.description}</div>
                </div>
              </div>

              {/* Number input */}
              <div className="flex items-center gap-1.5 shrink-0">
                <input
                  type="number"
                  value={values[field.key]}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  onChange={(e) =>
                    handleNumber(field.key, e.target.value, field.min, field.max, field.step)
                  }
                  className="w-16 text-center text-sm font-bold rounded-lg py-1.5 px-1"
                  style={{
                    background: `${field.color}15`,
                    border: `1px solid ${field.color}40`,
                    color: field.color,
                    outline: "none",
                  }}
                />
                <span className="text-xs text-slate-500 min-w-[3rem]">{field.unit}</span>
              </div>
            </div>

            {/* Slider */}
            <div className="relative mt-3">
              <input
                type="range"
                min={field.min}
                max={field.max}
                step={field.step}
                value={values[field.key]}
                onChange={(e) => handleSlider(field.key, e.target.value)}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, ${field.color} 0%, ${field.color} ${pct}%, rgba(71,85,105,0.4) ${pct}%, rgba(71,85,105,0.4) 100%)`,
                  accentColor: field.color,
                }}
              />
              <div className="flex justify-between mt-1">
                <span className="text-xs text-slate-600">{field.min}</span>
                <span className="text-xs text-slate-600">{field.max}</span>
              </div>
            </div>
          </motion.div>
        );
      })}

      <motion.button
        type="submit"
        disabled={loading}
        className="btn-primary mt-2 flex items-center justify-center gap-2 w-full"
        whileHover={{ scale: loading ? 1 : 1.02 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Analysing...
          </>
        ) : (
          <>
            <Brain size={18} />
            Analyse My Performance
            <ChevronRight size={16} />
          </>
        )}
      </motion.button>
    </motion.form>
  );
}

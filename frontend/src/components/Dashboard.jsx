import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart2,
  AlertTriangle,
  Lightbulb,
  Calendar,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";
import ArcGauge from "./ArcGauge";
import ScoreBreakdownChart from "./ScoreBreakdownChart";
import WeakAreasList from "./WeakAreasList";
import SuggestionsList from "./SuggestionsList";
import StudyPlan from "./StudyPlan";
import AnalysisCards from "./AnalysisCards";

const Section = ({ icon: Icon, title, children, color = "#6366F1", delay = 0, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45 }}
      className="glass-card overflow-hidden"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: `${color}20` }}
          >
            <Icon size={15} style={{ color }} />
          </div>
          <span className="text-sm font-semibold text-slate-200">{title}</span>
        </div>
        {open ? (
          <ChevronUp size={16} className="text-slate-500" />
        ) : (
          <ChevronDown size={16} className="text-slate-500" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-5 pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function Dashboard({ result }) {
  if (!result) return null;

  const { health_score, score_breakdown, analysis, weak_areas, suggestions, study_plan } = result;

  return (
    <motion.div
      className="flex flex-col gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero score card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card-strong p-6 glow-indigo"
      >
        <div className="text-xs text-indigo-400 font-semibold uppercase tracking-widest mb-4 text-center">
          Academic Health Score
        </div>
        <ArcGauge score={health_score} />

        {/* Score explanation */}
        <p className="text-xs text-slate-500 text-center mt-4 leading-relaxed">
          {score_breakdown.explanation}
        </p>
      </motion.div>

      {/* Analysis cards */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
      >
        <div className="text-xs text-slate-500 uppercase tracking-widest mb-3 px-1 font-medium">
          Performance Profile
        </div>
        <AnalysisCards analysis={analysis} />
      </motion.div>

      {/* Score Breakdown Radar */}
      <Section icon={BarChart2} title="Score Breakdown" color="#6366F1" delay={0.2}>
        <ScoreBreakdownChart
          componentScores={score_breakdown.component_scores}
          weights={score_breakdown.weights}
        />
      </Section>

      {/* Weak Areas */}
      <Section
        icon={AlertTriangle}
        title={`Weak Areas ${weak_areas.length > 0 ? `(${weak_areas.length})` : "· None"}`}
        color="#F59E0B"
        delay={0.3}
      >
        <WeakAreasList weakAreas={weak_areas} />
      </Section>

      {/* Suggestions */}
      <Section icon={Lightbulb} title="Recommendations" color="#10B981" delay={0.4}>
        <SuggestionsList suggestions={suggestions} />
      </Section>

      {/* Study Plan */}
      <Section icon={Calendar} title="Today's Study Plan" color="#FB7185" delay={0.5}>
        <StudyPlan plan={study_plan} />
      </Section>
    </motion.div>
  );
}

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "./components/Hero";
import InputForm from "./components/InputForm";
import Dashboard from "./components/Dashboard";
import ErrorAlert from "./components/ErrorAlert";
import { GraduationCap, Github, RefreshCw } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || ""; // Set VITE_API_URL in Vercel env vars to your Render backend URL

async function callAnalyzeAPI(payload) {
  const res = await fetch(`${API_BASE}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.detail || `Server error: ${res.status}`);
  }

  return res.json();
}

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const dashboardRef = useRef(null);

  const handleSubmit = async (values) => {
    setLoading(true);
    setError(null);

    try {
      const data = await callAnalyzeAPI(values);
      setResult(data);

      // Scroll to dashboard after a tick
      setTimeout(() => {
        dashboardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    } catch (err) {
      setError(
        err.message ||
          "Could not reach the Performance Agent API. Make sure the backend is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen">
      {/* Mesh background */}
      <div className="mesh-bg" />

      {/* Content */}
      <div className="relative z-10">
        {/* Nav */}
        <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
              <GraduationCap size={16} className="text-indigo-400" />
            </div>
            <span className="font-display font-semibold text-slate-200 text-sm">
              PerformAgent
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="http://localhost:8000/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-500 hover:text-indigo-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-indigo-500/10"
            >
              API Docs
            </a>
            <a
              href="#"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              <Github size={16} />
            </a>
          </div>
        </nav>

        {/* Main layout */}
        <main className="max-w-7xl mx-auto px-4 pb-20">
          <div className="pt-8 pb-4">
            <Hero />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* LEFT: Input Panel */}
            <div className="lg:sticky lg:top-6">
              <div className="glass-card-strong p-6 glow-indigo">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="font-display font-semibold text-slate-100 text-base">
                      Student Details
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Adjust sliders or type directly
                    </p>
                  </div>
                  {result && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      onClick={handleReset}
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-indigo-400 px-3 py-1.5 rounded-lg hover:bg-indigo-500/10 transition-all border border-slate-700/50 hover:border-indigo-500/30"
                    >
                      <RefreshCw size={12} />
                      Reset
                    </motion.button>
                  )}
                </div>

                <AnimatePresence>
                  {error && (
                    <ErrorAlert message={error} onDismiss={() => setError(null)} />
                  )}
                </AnimatePresence>

                <InputForm onSubmit={handleSubmit} loading={loading} />
              </div>

              {/* Info strip below form */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { label: "Rule Engine", desc: "Expert-system reasoning" },
                  { label: "AI Agent", desc: "Orchestrated pipeline" },
                  { label: "Explainable", desc: "Transparent outputs" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-card p-3 text-center"
                  >
                    <div className="text-xs font-semibold text-indigo-400">{item.label}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Dashboard Panel */}
            <div ref={dashboardRef}>
              <AnimatePresence mode="wait">
                {result ? (
                  <Dashboard key="dashboard" result={result} />
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-24 text-center"
                  >
                    <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-5 animate-pulse-glow">
                      <GraduationCap size={32} className="text-indigo-400/60" />
                    </div>
                    <h3 className="font-display font-semibold text-slate-400 mb-2">
                      Your Dashboard Awaits
                    </h3>
                    <p className="text-sm text-slate-600 max-w-xs leading-relaxed">
                      Fill in your academic details and hit{" "}
                      <span className="text-indigo-500">Analyse My Performance</span> to see
                      your personalised report.
                    </p>

                    {/* Decorative cards skeleton */}
                    <div className="mt-8 w-full max-w-sm flex flex-col gap-3 opacity-30">
                      {[80, 60, 70, 50].map((w, i) => (
                        <div key={i} className="glass-card p-3 flex gap-3 items-center">
                          <div className="w-8 h-8 rounded-lg bg-slate-700/60" />
                          <div className="flex-1 flex flex-col gap-1.5">
                            <div
                              className="h-2 bg-slate-700/60 rounded-full"
                              style={{ width: `${w}%` }}
                            />
                            <div
                              className="h-2 bg-slate-700/40 rounded-full"
                              style={{ width: `${w - 20}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/60 py-6 text-center">
          <p className="text-xs text-slate-600">
            Performance Analysis Agent · Agentic AI Driven Adaptive Learning System ·
            <span className="text-indigo-600 ml-1">
              Springer Book Chapter Project
            </span>
          </p>
        </footer>
      </div>
    </div>
  );
}

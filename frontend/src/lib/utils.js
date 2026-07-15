export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function getScoreColor(score) {
  if (score >= 85) return { text: "text-emerald-400", hex: "#10B981", label: "Excellent" };
  if (score >= 70) return { text: "text-indigo-400", hex: "#818CF8", label: "Good" };
  if (score >= 55) return { text: "text-amber-400", hex: "#F59E0B", label: "Average" };
  if (score >= 40) return { text: "text-orange-400", hex: "#FB923C", label: "Needs Improvement" };
  return { text: "text-rose-400", hex: "#F43F5E", label: "Critical" };
}

export function getRiskColor(risk) {
  const map = {
    Low: { text: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/30", hex: "#10B981" },
    Moderate: { text: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/30", hex: "#F59E0B" },
    High: { text: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/30", hex: "#FB923C" },
    Critical: { text: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/30", hex: "#F43F5E" },
  };
  return map[risk] || map.Moderate;
}

export function getSeverityLabel(s) {
  if (s === 3) return "Severe";
  if (s === 2) return "Moderate";
  return "Mild";
}

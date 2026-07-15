"""
Phase 6 — Weak Area Predictor
Converts triggered rule flags into a ranked list of weak areas, each with
a WHY explanation, using the rule engine's flags as its evidence base.
"""

from app.rules.rules import evaluate_rules, risk_level


def predict_weak_areas(cgpa: float, attendance: float, study_hours: float,
                        prep_days: float, assignment_completion: float) -> dict:
    flags = evaluate_rules(cgpa, attendance, study_hours, prep_days, assignment_completion)
    flags_sorted = sorted(flags, key=lambda f: f.severity, reverse=True)

    weak_areas = [
        {
            "code": f.code,
            "label": f.label,
            "why": f.reason,
            "severity": f.severity,
        }
        for f in flags_sorted
    ]

    return {
        "weak_areas": weak_areas,
        "risk_level": risk_level(flags),
        "flags_raw": flags_sorted,  # kept for downstream modules, not serialized directly
    }

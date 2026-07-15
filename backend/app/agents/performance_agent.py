"""
Performance Analysis Agent — the core intelligence of the Agentic AI system.

Pipeline: Student Data -> Analyze -> Reason -> Predict -> Plan -> Explain
This is Version 1 (rule-based baseline) from the roadmap's research-oriented
enhancement section: transparent and fully explainable.
"""

from app.services.scoring import calculate_health_score
from app.services.predictor import predict_weak_areas
from app.services.advisor import generate_suggestions
from app.services.planner import generate_study_plan


def _performance_narrative(score_result: dict, risk: str, weak_count: int) -> dict:
    classification = score_result["classification"]
    consistency = "high" if weak_count == 0 else "moderate" if weak_count <= 2 else "low"
    discipline = "strong" if score_result["component_scores"]["study"] >= 60 else "developing"

    return {
        "overall_performance": f"{classification} ({score_result['overall_score']}/100)",
        "academic_discipline": discipline,
        "consistency": consistency,
        "risk_level": risk,
        "learning_behaviour": (
            "Proactive and self-directed" if weak_count == 0
            else "Reactive — improvements needed in planning ahead" if weak_count <= 2
            else "Under strain — several habits need immediate attention"
        ),
    }


def run_performance_agent(cgpa: float, attendance: float, study_hours: float,
                           prep_days: float, assignment_completion: float) -> dict:
    # 1. Analyze + Reason (rule engine) -> 2. Predict (weak areas)
    prediction = predict_weak_areas(cgpa, attendance, study_hours, prep_days, assignment_completion)
    weak_areas = prediction["weak_areas"]
    weak_codes = [w["code"] for w in weak_areas]

    # Scoring
    score_result = calculate_health_score(cgpa, attendance, study_hours, prep_days, assignment_completion)

    # 3. Plan
    study_plan = generate_study_plan(weak_codes)

    # 4. Explain (suggestions + narrative)
    suggestions = generate_suggestions(weak_areas)
    analysis = _performance_narrative(score_result, prediction["risk_level"], len(weak_areas))

    return {
        "health_score": score_result["overall_score"],
        "performance": score_result["classification"],
        "score_breakdown": score_result,
        "analysis": analysis,
        "weak_areas": weak_areas,
        "suggestions": suggestions,
        "study_plan": study_plan,
    }

"""
Phase 5 — Academic Health Score
Weighted scoring algorithm -> Overall Academic Health Score (0-100).
Weights: CGPA 30%, Attendance 20%, Study 20%, Preparation 15%, Assignment 15%
"""

WEIGHTS = {
    "cgpa": 0.30,
    "attendance": 0.20,
    "study": 0.20,
    "preparation": 0.15,
    "assignment": 0.15,
}


def _cgpa_score(cgpa: float) -> float:
    return max(0.0, min(100.0, (cgpa / 10.0) * 100))


def _attendance_score(attendance: float) -> float:
    return max(0.0, min(100.0, attendance))


def _study_score(study_hours: float, cap: float = 5.0) -> float:
    return max(0.0, min(100.0, (study_hours / cap) * 100))


def _preparation_score(prep_days: float, cap: float = 14.0) -> float:
    return max(0.0, min(100.0, (prep_days / cap) * 100))


def _assignment_score(assignment_completion: float) -> float:
    return max(0.0, min(100.0, assignment_completion))


def classify(score: float) -> str:
    if score >= 85:
        return "Excellent"
    if score >= 70:
        return "Good"
    if score >= 55:
        return "Average"
    if score >= 40:
        return "Needs Improvement"
    return "Critical"


def calculate_health_score(cgpa: float, attendance: float, study_hours: float,
                            prep_days: float, assignment_completion: float) -> dict:
    components = {
        "cgpa": _cgpa_score(cgpa),
        "attendance": _attendance_score(attendance),
        "study": _study_score(study_hours),
        "preparation": _preparation_score(prep_days),
        "assignment": _assignment_score(assignment_completion),
    }

    overall = sum(components[k] * WEIGHTS[k] for k in WEIGHTS)
    overall = round(overall, 1)
    classification = classify(overall)

    explanation = (
        f"Health score is a weighted blend of CGPA ({components['cgpa']:.0f}/100 @30%), "
        f"attendance ({components['attendance']:.0f}/100 @20%), study consistency "
        f"({components['study']:.0f}/100 @20%), exam-prep lead time "
        f"({components['preparation']:.0f}/100 @15%), and assignment discipline "
        f"({components['assignment']:.0f}/100 @15%), producing an overall score of "
        f"{overall}/100, classified as '{classification}'."
    )

    return {
        "overall_score": overall,
        "classification": classification,
        "component_scores": {k: round(v, 1) for k, v in components.items()},
        "weights": WEIGHTS,
        "explanation": explanation,
    }

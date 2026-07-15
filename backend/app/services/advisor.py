"""
Phase 7 — Suggestion Generator
Maps each triggered weak-area code to a concrete, personalized recommendation.
"""

SUGGESTION_MAP = {
    "ATTENDANCE_CRITICAL": "Attend every class this week without exception; talk to a mentor "
                            "about what's driving the absences.",
    "ATTENDANCE_LOW": "Raise attendance above 85% by treating class time as non-negotiable "
                       "for the next two weeks.",
    "STUDY_CRITICAL": "Block at least 2 hours/day of focused self-study starting tomorrow, "
                       "using a distraction-free environment.",
    "STUDY_LOW": "Increase daily study time to 4 hours/day, split into focused sessions "
                 "using the Pomodoro technique.",
    "PREP_LATE": "Begin exam preparation at least 10 days earlier than your current habit; "
                 "create a topic-wise countdown checklist.",
    "PREP_SHORT": "Shift your prep start date earlier by a week and front-load the hardest "
                  "topics first.",
    "ASSIGNMENT_CRITICAL": "Clear the assignment backlog this week; complete new assignments "
                            "within 24 hours of being assigned.",
    "ASSIGNMENT_LOW": "Complete assignments within 24 hours of receiving them instead of "
                       "leaving them for the deadline.",
    "CGPA_RISK": "Focus revision time on your weakest subjects and use active recall "
                 "(self-testing) instead of passive re-reading.",
    "STRESS_RISK": "Introduce short daily mock quizzes to convert last-minute cramming into "
                    "steady, low-stress practice.",
}

DEFAULT_SUGGESTIONS = [
    "Maintain your current routine and use active recall during revision to keep gains stable.",
    "Do a weekly self-review of grades, attendance, and assignment status to catch drift early.",
]


def generate_suggestions(weak_areas: list[dict]) -> list[str]:
    if not weak_areas:
        return DEFAULT_SUGGESTIONS

    suggestions = []
    for area in weak_areas:
        suggestion = SUGGESTION_MAP.get(area["code"])
        if suggestion and suggestion not in suggestions:
            suggestions.append(suggestion)
    return suggestions

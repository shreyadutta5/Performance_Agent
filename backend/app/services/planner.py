"""
Phase 8 — Study Planner
Generates a today's-schedule timetable that adapts to the student's weak areas.
Weak-area codes get extra dedicated blocks; otherwise a balanced default plan is used.
"""

BASE_PLAN = [
    ("07:30", "08:30", "Revision"),
    ("08:30", "10:00", "Core Subject Practice"),
    ("10:00", "10:20", "Break"),
    ("10:20", "12:00", "Secondary Subject Study"),
    ("12:00", "14:00", "Lunch"),
    ("14:00", "16:00", "Assignments"),
    ("16:00", "18:00", "Mock Quiz"),
    ("18:00", "19:00", "Revision"),
]

WEAK_AREA_BLOCKS = {
    "ATTENDANCE_CRITICAL": ("06:30", "07:30", "Pre-class Preview (build class-attendance habit)"),
    "ATTENDANCE_LOW": ("06:30", "07:30", "Pre-class Preview (build class-attendance habit)"),
    "STUDY_CRITICAL": ("19:00", "20:30", "Extra Focused Study Block"),
    "STUDY_LOW": ("19:00", "20:00", "Extra Focused Study Block"),
    "PREP_LATE": ("20:00", "21:00", "Exam Countdown Prep"),
    "PREP_SHORT": ("20:00", "20:45", "Exam Countdown Prep"),
    "ASSIGNMENT_CRITICAL": ("21:00", "22:00", "Assignment Backlog Clearing"),
    "ASSIGNMENT_LOW": ("21:00", "21:45", "Assignment Backlog Clearing"),
}


def generate_study_plan(weak_area_codes: list[str]) -> list[dict]:
    plan = [{"start": s, "end": e, "activity": a} for s, e, a in BASE_PLAN]

    added = set()
    for code in weak_area_codes:
        block = WEAK_AREA_BLOCKS.get(code)
        if block and block not in added:
            s, e, a = block
            plan.append({"start": s, "end": e, "activity": a})
            added.add(block)

    plan.sort(key=lambda x: x["start"])
    return plan

"""
Phase 4 — Rule Engine
Pure rule-based reasoning (no LLM calls here) that turns raw student
signals into a structured list of triggered "risk flags". This is the
transparent, explainable baseline (Version 1) referenced in the roadmap.
"""

from dataclasses import dataclass


@dataclass
class RuleFlag:
    code: str
    label: str
    reason: str
    severity: int  # 1 = mild, 2 = moderate, 3 = severe


def evaluate_rules(cgpa: float, attendance: float, study_hours: float,
                    prep_days: float, assignment_completion: float) -> list[RuleFlag]:
    flags: list[RuleFlag] = []

    # --- Attendance rules ---
    if attendance < 60:
        flags.append(RuleFlag(
            "ATTENDANCE_CRITICAL", "Severe attendance shortfall",
            f"Attendance is {attendance:.0f}%, well below the 75% baseline required for "
            f"consistent classroom exposure.", 3))
    elif attendance < 75:
        flags.append(RuleFlag(
            "ATTENDANCE_LOW", "Poor attendance",
            f"Attendance is {attendance:.0f}%, under the 75% threshold linked to reliable "
            f"concept retention.", 2))

    # --- Study hours rules ---
    if study_hours < 1:
        flags.append(RuleFlag(
            "STUDY_CRITICAL", "Very low self-study time",
            f"Only {study_hours:.1f} hrs/day of self-study is being logged, which is "
            f"insufficient to reinforce classroom learning.", 3))
    elif study_hours < 2:
        flags.append(RuleFlag(
            "STUDY_LOW", "Insufficient study time",
            f"{study_hours:.1f} hrs/day is below the 2 hr/day minimum for steady progress.", 2))

    # --- Exam preparation timing rules ---
    if prep_days < 3:
        flags.append(RuleFlag(
            "PREP_LATE", "Late exam preparation",
            f"Preparation typically starts only {prep_days:.0f} day(s) before an exam, "
            f"leaving little time for revision and increasing exam-day stress.", 3))
    elif prep_days < 7:
        flags.append(RuleFlag(
            "PREP_SHORT", "Short exam preparation window",
            f"Preparation starts {prep_days:.0f} days before exams; starting 10+ days earlier "
            f"would reduce last-minute pressure.", 1))

    # --- Assignment completion rules ---
    if assignment_completion < 50:
        flags.append(RuleFlag(
            "ASSIGNMENT_CRITICAL", "Assignment backlog",
            f"Only {assignment_completion:.0f}% of assignments are completed on time, "
            f"indicating a consistency problem.", 3))
    elif assignment_completion < 60:
        flags.append(RuleFlag(
            "ASSIGNMENT_LOW", "Low assignment completion",
            f"Assignment completion sits at {assignment_completion:.0f}%, below the 60% "
            f"consistency baseline.", 2))

    # --- CGPA trend risk (compound rule) ---
    weak_signal_count = sum([
        attendance < 75,
        study_hours < 2,
        prep_days < 3,
        assignment_completion < 60,
    ])
    if weak_signal_count >= 2 and cgpa < 8.5:
        flags.append(RuleFlag(
            "CGPA_RISK", "Risk of CGPA decline",
            f"{weak_signal_count} weak behavioural signals detected alongside a CGPA of "
            f"{cgpa:.1f}, indicating momentum could turn negative next semester.", 2))

    if weak_signal_count >= 3:
        flags.append(RuleFlag(
            "STRESS_RISK", "High stress before exams",
            "Multiple weak signals compound close to exams, raising the likelihood of "
            "cramming-induced stress.", 2))

    return flags


def risk_level(flags: list[RuleFlag]) -> str:
    """Multiple weak parameters increase risk level."""
    if not flags:
        return "Low"
    total_severity = sum(f.severity for f in flags)
    severe = sum(1 for f in flags if f.severity == 3)
    if severe >= 2 or total_severity >= 8:
        return "Critical"
    if severe >= 1 or total_severity >= 5:
        return "High"
    if total_severity >= 2:
        return "Moderate"
    return "Low"

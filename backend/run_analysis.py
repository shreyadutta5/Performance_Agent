"""
Takes the raw survey responses (Student_Response.pdf), keeps ONLY the first
5 questions (CGPA / Attendance / Study hours / Exam-prep timing / Assignment
completion), converts each categorical answer into the numeric signal the
Performance Analysis Agent expects, and runs every student through the
full pipeline: Analyze -> Reason -> Predict -> Plan -> Explain.
"""

import csv
import json
import sys
import os

sys.path.insert(0, os.path.dirname(__file__))
from app.agents.performance_agent import run_performance_agent  # noqa: E402

# ---- Raw survey rows: (CGPA band, Attendance band, Study-hours band, Prep-timing band, Assignment-completion band) ----
RAW_ROWS = [
    ("8.0 - 9.0", "75% - 85%", "2-4 hours", "One month before", "Often"),
    ("8.0 - 9.0", "65% - 75%", "Less than 1 hour", "One week before", "Sometimes"),
    ("7.0 - 8.0", "Above 85%", "Less than 1 hour", "One day before", "Always"),
    ("Above 9.0", "Above 85%", "More than 6 hours", "I study regularly throughout the semester", "Always"),
    ("8.0 - 9.0", "75% - 85%", "1-2 hours", "Two weeks before", "Often"),
    ("8.0 - 9.0", "65% - 75%", "Less than 1 hour", "One day before", "Often"),
    ("7.0 - 8.0", "65% - 75%", "1-2 hours", "Two weeks before", "Sometimes"),
    ("Above 9.0", "Above 85%", "1-2 hours", "I study regularly throughout the semester", "Always"),
    ("8.0 - 9.0", "Above 85%", "1-2 hours", "I study regularly throughout the semester", "Always"),
    ("8.0 - 9.0", "75% - 85%", "1-2 hours", "One day before", "Often"),
    ("8.0 - 9.0", "75% - 85%", "Less than 1 hour", "One week before", "Often"),
    ("8.0 - 9.0", "65% - 75%", "4-6 hours", "One day before", "Always"),
    ("7.0 - 8.0", "75% - 85%", "4-6 hours", "Two weeks before", "Always"),
    ("8.0 - 9.0", "75% - 85%", "1-2 hours", "One week before", "Sometimes"),
    ("7.0 - 8.0", "Below 50%", "4-6 hours", "Two weeks before", "Often"),
    ("8.0 - 9.0", "75% - 85%", "2-4 hours", "I study regularly throughout the semester", "Always"),
    ("Above 9.0", "75% - 85%", "4-6 hours", "One day before", "Always"),
    ("7.0 - 8.0", "75% - 85%", "2-4 hours", "Two weeks before", "Always"),
    ("8.0 - 9.0", "65% - 75%", "2-4 hours", "Two weeks before", "Sometimes"),
    ("8.0 - 9.0", "75% - 85%", "1-2 hours", "One day before", "Often"),
    ("8.0 - 9.0", "65% - 75%", "2-4 hours", "One week before", "Always"),
    ("7.0 - 8.0", "Above 85%", "2-4 hours", "Two weeks before", "Always"),
    ("Above 9.0", "75% - 85%", "4-6 hours", "Two weeks before", "Always"),
    ("8.0 - 9.0", "Below 50%", "2-4 hours", "Two weeks before", "Always"),
    ("8.0 - 9.0", "65% - 75%", "Less than 1 hour", "One day before", "Often"),
    ("7.0 - 8.0", "75% - 85%", "2-4 hours", "Two weeks before", "Always"),
]

CGPA_MAP = {
    "Above 9.0": 9.5,
    "8.0 - 9.0": 8.5,
    "7.0 - 8.0": 7.5,
    "Below 7.0": 6.5,
}

ATTENDANCE_MAP = {
    "Above 85%": 90,
    "75% - 85%": 80,
    "65% - 75%": 70,
    "50% - 65%": 57,
    "Below 50%": 45,
}

STUDY_HOURS_MAP = {
    "More than 6 hours": 7,
    "4-6 hours": 5,
    "2-4 hours": 3,
    "1-2 hours": 1.5,
    "Less than 1 hour": 0.5,
}

PREP_DAYS_MAP = {
    "I study regularly throughout the semester": 30,
    "One month before": 30,
    "Two weeks before": 14,
    "One week before": 7,
    "One day before": 1,
}

ASSIGNMENT_MAP = {
    "Always": 95,
    "Often": 75,
    "Sometimes": 50,
    "Rarely": 25,
    "Never": 5,
}


def to_numeric(row):
    cgpa_band, att_band, study_band, prep_band, assign_band = row
    return {
        "cgpa": CGPA_MAP[cgpa_band],
        "attendance": ATTENDANCE_MAP[att_band],
        "study_hours": STUDY_HOURS_MAP[study_band],
        "prep_days": PREP_DAYS_MAP[prep_band],
        "assignment_completion": ASSIGNMENT_MAP[assign_band],
    }


def main():
    results = []
    for i, row in enumerate(RAW_ROWS, start=1):
        numeric = to_numeric(row)
        agent_result = run_performance_agent(**numeric)
        results.append({
            "student_id": f"S{i:02d}",
            "raw_survey_answers": {
                "cgpa_band": row[0],
                "attendance_band": row[1],
                "study_hours_band": row[2],
                "exam_prep_band": row[3],
                "assignment_completion_band": row[4],
            },
            "numeric_inputs": numeric,
            "health_score": agent_result["health_score"],
            "performance": agent_result["performance"],
            "risk_level": agent_result["analysis"]["risk_level"],
            "weak_areas": [w["label"] for w in agent_result["weak_areas"]],
            "top_suggestions": agent_result["suggestions"][:3],
            "full_result": agent_result,
        })

    out_dir = os.path.join(os.path.dirname(__file__), "..", "database")
    os.makedirs(out_dir, exist_ok=True)

    # Full JSON (with complete agent output per student)
    with open(os.path.join(out_dir, "results_full.json"), "w") as f:
        json.dump(results, f, indent=2)

    # Compact CSV summary
    csv_path = os.path.join(out_dir, "results_summary.csv")
    with open(csv_path, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow([
            "student_id", "cgpa", "attendance", "study_hours", "prep_days",
            "assignment_completion", "health_score", "performance", "risk_level",
            "weak_area_count", "weak_areas", "top_suggestion"
        ])
        for r in results:
            ni = r["numeric_inputs"]
            writer.writerow([
                r["student_id"], ni["cgpa"], ni["attendance"], ni["study_hours"],
                ni["prep_days"], ni["assignment_completion"], r["health_score"],
                r["performance"], r["risk_level"], len(r["weak_areas"]),
                "; ".join(r["weak_areas"]) if r["weak_areas"] else "None",
                r["top_suggestions"][0] if r["top_suggestions"] else "",
            ])

    print(f"Processed {len(results)} students.")
    print(f"Full JSON  -> {os.path.abspath(os.path.join(out_dir, 'results_full.json'))}")
    print(f"Summary CSV -> {os.path.abspath(csv_path)}")

    # Quick console overview
    print("\n{:<6}{:<8}{:<20}{:<10}{:<10}".format("ID", "Score", "Performance", "Risk", "#Weak"))
    for r in results:
        print("{:<6}{:<8}{:<20}{:<10}{:<10}".format(
            r["student_id"], r["health_score"], r["performance"], r["risk_level"], len(r["weak_areas"])))


if __name__ == "__main__":
    main()

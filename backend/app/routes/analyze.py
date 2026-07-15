"""
Phase 9 — API
POST /analyze
"""

from fastapi import APIRouter
from app.schemas.student import StudentInput, AnalysisResult
from app.agents.performance_agent import run_performance_agent

router = APIRouter()


@router.post("/analyze", response_model=AnalysisResult)
def analyze_student(payload: StudentInput):
    result = run_performance_agent(
        cgpa=payload.cgpa,
        attendance=payload.attendance,
        study_hours=payload.study_hours,
        prep_days=payload.prep_days,
        assignment_completion=payload.assignment_completion,
    )
    return result

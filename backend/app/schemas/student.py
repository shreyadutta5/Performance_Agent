"""
Phase 3 — Student Input Model
Only the 5 core behavioural signals the Performance Agent reasons over.
"""

from pydantic import BaseModel, Field


class StudentInput(BaseModel):
    cgpa: float = Field(..., ge=0, le=10, description="Current CGPA on a 10-point scale")
    attendance: float = Field(..., ge=0, le=100, description="Average attendance percentage")
    study_hours: float = Field(..., ge=0, description="Average daily self-study hours (outside class)")
    prep_days: float = Field(..., ge=0, description="Days before an exam that prep typically starts")
    assignment_completion: float = Field(..., ge=0, le=100, description="Assignment completion rate (%)")

    class Config:
        json_schema_extra = {
            "example": {
                "cgpa": 8.1,
                "attendance": 82,
                "study_hours": 3,
                "prep_days": 7,
                "assignment_completion": 90,
            }
        }


class AnalysisResult(BaseModel):
    health_score: float
    performance: str
    score_breakdown: dict
    analysis: dict
    weak_areas: list
    suggestions: list
    study_plan: list

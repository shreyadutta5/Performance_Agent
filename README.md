# Performance Analysis Agent

Core intelligence module for the Springer book-chapter project *"Agentic AI Driven
Adaptive Learning System Based on Student Behavioral Analytics."*

Built by following **Process 2 — Step-by-Step Vibe Coding Roadmap** (Phases 1–9)
from `Performance_Agent_Idea.pdf`, using **Version 1 (rule-based baseline)** — the
transparent, explainable expert-system approach the roadmap recommends starting with.

## Pipeline

```
Student Data -> Analyze -> Reason -> Predict -> Plan -> Explain
```

```
Student Inputs
     │
     ▼
FastAPI Endpoint (/analyze)
     │
     ▼
Pydantic Validation
     │
     ▼
Rule Engine (app/rules/rules.py)
     │
     ▼
Health Score Calculator (app/services/scoring.py)
     │
     ▼
Weak Area Predictor (app/services/predictor.py)
     │
     ▼
Suggestion Generator (app/services/advisor.py)
     │
     ▼
Study Planner (app/services/planner.py)
     │
     ▼
JSON Response
```

## Folder structure

```
performance-agent/
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI app (Phase 2)
│   │   ├── routes/analyze.py  # POST /analyze (Phase 9)
│   │   ├── schemas/student.py # Pydantic input model (Phase 3)
│   │   ├── rules/rules.py     # Rule engine (Phase 4)
│   │   ├── services/
│   │   │   ├── scoring.py     # Academic Health Score (Phase 5)
│   │   │   ├── predictor.py   # Weak Area Predictor (Phase 6)
│   │   │   ├── advisor.py     # Suggestion Generator (Phase 7)
│   │   │   └── planner.py     # Study Planner (Phase 8)
│   │   └── agents/performance_agent.py  # Orchestrates the full pipeline
│   ├── run_analysis.py        # Batch-runs real survey data through the agent
│   └── requirements.txt
├── database/
│   ├── results_full.json      # Full agent output per student
│   └── results_summary.csv    # Compact per-student summary
├── frontend/                  # (not built in this pass — see note below)
└── docs/
```

## Running the API

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

`POST /analyze`

```json
{
  "cgpa": 8.1,
  "attendance": 82,
  "study_hours": 3,
  "prep_days": 7,
  "assignment_completion": 90
}
```

returns `health_score`, `performance`, `score_breakdown`, `analysis`, `weak_areas`,
`suggestions`, and `study_plan`.

## Real data run (Student_Response.pdf, Q1–Q5 only)

`run_analysis.py` takes only the first five survey questions —
**CGPA, Attendance, Study hours, Exam-prep timing, Assignment completion** — from
the 26 real responses, maps each categorical band to a numeric signal
(e.g. `"75% - 85%"` → `80`, `"Two weeks before"` → `14 days`), and runs every
student through the agent. Results are in `database/results_full.json` and
`database/results_summary.csv`.

```bash
cd backend
python3 run_analysis.py
```

## Scoring weights

| Component    | Weight |
|--------------|--------|
| CGPA         | 30%    |
| Attendance   | 20%    |
| Study hours  | 20%    |
| Exam prep    | 15%    |
| Assignments  | 15%    |

Classification bands: Excellent (85+), Good (70–84), Average (55–69),
Needs Improvement (40–54), Critical (<40).

## Note on scope

This build implements Phases 1–9 and 11 (backend, rule engine, scoring, prediction,
suggestions, planner, API, and full pipeline wiring), which is the "core intelligence"
the roadmap calls out as the priority. The React/Tailwind dashboard (Phase 10) and
the LLM-enhanced Version 2 mentioned in the roadmap's research-oriented enhancement
section are natural next steps once this baseline is validated.

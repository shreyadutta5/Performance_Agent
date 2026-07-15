"""
Phase 2 — FastAPI entrypoint
Run with: uvicorn app.main:app --reload
"""

import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.analyze import router as analyze_router

app = FastAPI(
    title="Performance Analysis Agent",
    description="Agentic AI Driven Adaptive Learning System — Performance Analysis Agent API",
    version="1.0.0",
)

# Allow localhost for dev + your Vercel frontend URL for production
# Set ALLOWED_ORIGINS env var on Render to your Vercel URL, e.g.:
# https://performance-agent.vercel.app
allowed_origins_env = os.getenv("ALLOWED_ORIGINS", "")
ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
    *[o.strip() for o in allowed_origins_env.split(",") if o.strip()],
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router)


@app.get("/")
def root():
    return {"status": "ok", "agent": "Performance Analysis Agent", "docs": "/docs"}

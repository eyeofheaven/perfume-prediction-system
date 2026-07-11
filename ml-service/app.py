import os
from contextlib import asynccontextmanager
from typing import List, Optional, Any
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import logging

from recommendation.hybrid_engine import HybridRecommendationEngine

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize engine (before app creation so lifespan can reference it)
engine = HybridRecommendationEngine()

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load ML engine on startup, clean up on shutdown."""
    logger.info("🚀 Loading perfume dataset into ML engine...")
    try:
        engine.load_data()
        engine.fit()
        logger.info(f"✅ ML Engine ready with {len(engine.perfumes_df)} perfumes")
    except Exception as e:
        logger.error(f"❌ Engine initialization failed: {e}")
    yield
    logger.info("🛑 ML Engine shutting down...")

app = FastAPI(
    title="Perfume Prediction ML Service",
    description="Hybrid recommendation engine using CountVectorizer + Cosine + Jaccard similarity",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RecommendationRequest(BaseModel):
    top_notes: List[str] = []
    middle_notes: List[str] = []
    base_notes: List[str] = []
    family: Optional[str] = ""
    budget: Optional[Any] = ""       # accepts str OR number from frontend
    longevity: Optional[str] = ""
    sillage: Optional[str] = ""
    gender: Optional[str] = ""
    season: Optional[str] = ""
    top_k: Optional[int] = 12
    limit: Optional[int] = None          # alias for top_k
    exclude_id: Optional[str] = None     # exclude this perfume from results
    # ── India Edition fields ──────────────────────────────────────────────
    city: Optional[str] = ""            # Indian city e.g. "Mumbai", "Delhi"
    occasion: Optional[str] = ""        # e.g. "wedding", "diwali", "office"
    prefer_indian: Optional[bool] = False  # boost Indian brands
    prefer_attar: Optional[bool] = False   # filter to attars


class RecommendationResponse(BaseModel):
    recommendations: List[dict]
    total_candidates: int
    query_soup: str


@app.get("/health")
async def health():
    return {
        "status": "OK",
        "service": "Perfume ML Service",
        "perfumes_loaded": len(engine.perfumes_df) if engine.perfumes_df is not None else 0,
        "engine_fitted": engine.is_fitted,
    }


@app.post("/recommend", response_model=RecommendationResponse)
async def recommend(request: RecommendationRequest):
    if not engine.is_fitted:
        raise HTTPException(status_code=503, detail="ML engine not ready. Please try again in a moment.")

    if not any([request.top_notes, request.middle_notes, request.base_notes, request.family]):
        raise HTTPException(status_code=400, detail="Provide at least one note or fragrance family.")

    top_k = request.limit or request.top_k or 12

    results = engine.recommend(
        top_notes=request.top_notes,
        middle_notes=request.middle_notes,
        base_notes=request.base_notes,
        family=request.family or "",
        budget=str(request.budget) if request.budget else "",
        longevity=request.longevity or "",
        sillage=request.sillage or "",
        gender=request.gender or "",
        season=request.season or "",
        top_k=top_k,
        exclude_id=request.exclude_id,
        city=request.city or "",
        occasion=request.occasion or "",
        prefer_indian=request.prefer_indian or False,
        prefer_attar=request.prefer_attar or False,
    )

    return RecommendationResponse(
        recommendations=results["recommendations"],
        total_candidates=results["total_candidates"],
        query_soup=results["query_soup"],
    )


@app.post("/reload")
async def reload_data():
    """Reload perfume data from MongoDB — call after adding new perfumes."""
    engine.load_data()
    engine.fit()
    return {"message": f"Engine reloaded with {len(engine.perfumes_df)} perfumes"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)

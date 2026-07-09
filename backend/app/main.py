"""Main FastAPI application."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging

from app.config import settings

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan context manager for startup/shutdown."""
    logger.info("Starting CourtVision AI Backend")
    yield
    logger.info("Shutting down CourtVision AI Backend")


app = FastAPI(
    title="CourtVision AI",
    description="Real-Time NBA Shot Probability Engine",
    version="0.1.0",
    lifespan=lifespan,
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Simple health check endpoint
@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "ok",
        "message": "CourtVision AI Backend is running"
    }


@app.get("/api/predict")
async def get_prediction(video_id: str, frame_number: int = 0):
    """Get shot probability prediction for a frame."""
    return {
        "frame_number": frame_number,
        "probability": 0.75,
        "confidence": "high",
        "nearest_defender_distance": 6.2,
        "shot_distance": 24.5,
        "expected_points": 2.25,
        "factors": {
            "positive": ["Open shooter", "Corner 3"],
            "negative": ["Deep range"]
        }
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
    )

"""Configuration settings."""

from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Application settings."""

    # Server
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    DEBUG: bool = True

    # Database
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/courtvision"
    REDIS_URL: str = "redis://localhost:6379/0"

    # API
    API_V1_STR: str = "/api"
    PROJECT_NAME: str = "CourtVision AI"

    # CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:8000",
    ]

    # File uploads
    MAX_UPLOAD_SIZE: int = 5000000000  # 5GB
    UPLOAD_DIR: str = "./uploads"
    ALLOWED_VIDEO_FORMATS: List[str] = ["mp4", "avi", "mov"]

    # ML Models
    MODEL_PATH: str = "./models"
    MODEL_VERSION: str = "v1"
    USE_CUDA: bool = True
    CUDA_DEVICE: int = 0

    # NBA API
    NBA_API_KEY: str = ""

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()

from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List


class Settings(BaseSettings):
    APP_NAME: str = "CareerPilot AI"
    APP_VERSION: str = "1.0.0"

    HOST: str = "127.0.0.1"
    PORT: int = 8000

    DATABASE_URL: str = "sqlite:///./careerpilot.db"

    UPLOAD_DIR: str = "uploads"
    REPORT_DIR: str = "reports"
    LOG_DIR: str = "logs"
    CHROMA_DB_DIR: str = "chroma_db"
    GOOGLE_API_KEY: str
    MAX_FILE_SIZE: int = 5 * 1024 * 1024  # 5 MB

    ALLOWED_EXTENSIONS: List[str] = [
        ".pdf",
        ".docx",
        ".jpg",
        ".jpeg",
        ".png",
    ]

    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]

    LOG_LEVEL: str = "INFO"

    model_config = SettingsConfigDict(
        env_file=".env",
        case_sensitive=True,
        extra="ignore",
    )


settings = Settings()

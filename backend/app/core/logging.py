import os
import sys

from loguru import logger

from app.core.config import settings

os.makedirs(settings.LOG_DIR, exist_ok=True)

logger.remove()

logger.add(
    sys.stdout,
    level=settings.LOG_LEVEL,
    colorize=True,
)

logger.add(
    f"{settings.LOG_DIR}/app.log",
    rotation="10 MB",
    retention="10 days",
    level=settings.LOG_LEVEL,
    enqueue=True,
)

__all__ = ["logger"]
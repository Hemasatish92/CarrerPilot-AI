from fastapi import APIRouter

from app.api.routes.health import router as health_router
from app.api.routes.models import router as models_router
from app.api.routes.upload import router as upload_router
from app.api.routes.search import router as search_router
from app.api.routes.analyze import router as analyze_router
from app.api.routes.chat import router as chat_router
from app.api.routes.job_match import router as job_match_router
from app.api.routes.report import router as report_router
from app.api.routes.settings import router as settings_router
from app.api.routes.auth import router as auth_router
from app.api.routes.resume import router as resume_router

api_router = APIRouter()
api_router.include_router(
    settings_router,
    prefix="/settings",
    tags=["Settings"],
)
api_router.include_router(
    resume_router,
    prefix="/resumes",
    tags=["Resume History"],
)
api_router.include_router(
    auth_router,
    prefix="/auth",
    tags=["Authentication"],
)
api_router.include_router(
    health_router,
  
    prefix="/health",
    tags=["Health"],
)

api_router.include_router(
    report_router,
    prefix="/report",
    tags=["Report"],
)

api_router.include_router(
    job_match_router,
    prefix="/job-match",
    tags=["Job Match"],
)

api_router.include_router(
    chat_router,
    prefix="/chat",
    tags=["Chat"],
)

api_router.include_router(
    analyze_router,
    prefix="/analyze",
    tags=["Analysis"],
)

api_router.include_router(
    search_router,
    prefix="/search",
    tags=["Search"],
)

api_router.include_router(
    models_router,
    prefix="/models",
    tags=["Models"],
)

api_router.include_router(
    upload_router,
    prefix="/upload",
    tags=["Upload"],
)
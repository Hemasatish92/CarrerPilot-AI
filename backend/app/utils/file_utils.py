import shutil
import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile

from app.core.config import settings


UPLOAD_DIR = Path(settings.UPLOAD_DIR)
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


def validate_file(file: UploadFile):

    extension = Path(file.filename).suffix.lower()

    if extension not in settings.ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type."
        )


def create_workspace():

    resume_id = str(uuid.uuid4())

    workspace = UPLOAD_DIR / resume_id

    workspace.mkdir(parents=True, exist_ok=True)

    return resume_id, workspace


def save_file(file: UploadFile):

    resume_id, workspace = create_workspace()

    filename = file.filename

    file_path = workspace / filename

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return resume_id, str(file_path), str(workspace)
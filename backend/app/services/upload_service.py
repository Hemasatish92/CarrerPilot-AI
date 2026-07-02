from fastapi import UploadFile

from app.database.resume_manager import ResumeManager
from app.database.database import SessionLocal
from app.database.models import Resume
from app.database.models import User

from app.rag.ingest import ResumeIngestor
from app.resume.extractor import ResumeExtractor

from app.utils.file_utils import (
    save_file,
    validate_file,
)

from app.utils.text_utils import save_text


class UploadService:

    @staticmethod
    def upload_resume(
        file: UploadFile,
        current_user: User,
    ):

        validate_file(file)

        resume_id, file_path, workspace = save_file(file)

        text = ResumeExtractor.extract(file_path)

        text_path = save_text(workspace, text)

        metadata = {
            "resume_id": resume_id,
            "filename": file.filename,
            "content_type": file.content_type,
            "characters": len(text),
            "words": len(text.split()),
        }

        ResumeManager.save_metadata(
            workspace,
            metadata,
        )

        rag = ResumeIngestor()

        rag_result = rag.ingest(
            resume_id=resume_id,
            workspace=workspace,
        )

        db = SessionLocal()

        try:

            resume = Resume(
                resume_id=resume_id,
                filename=file.filename,
                workspace=workspace,
                user_id=current_user.id,
            )

            db.add(resume)
            db.commit()

        finally:

            db.close()

        return {
            "resume_id": resume_id,
            "filename": file.filename,
            "workspace": workspace,
            "resume_path": file_path,
            "text_path": text_path,
            "characters": len(text),
            "words": len(text.split()),
            "chunks": rag_result["chunks"],
        }
from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database.database import get_db
from app.database.models import Resume
from app.database.models import User

from app.auth.dependencies import get_current_user

router = APIRouter()


@router.get("/")
def get_resumes(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    resumes = (
        db.query(Resume)
        .filter(
            Resume.user_id == current_user.id
        )
        .order_by(
            Resume.uploaded_at.desc()
        )
        .all()
    )

    data = []

    for resume in resumes:

        data.append(
            {
                "id": resume.id,
                "resume_id": resume.resume_id,
                "filename": resume.filename,
                "workspace": resume.workspace,
                "uploaded_at": resume.uploaded_at,
            }
        )

    return {
        "success": True,
        "data": data,
    }


@router.delete("/{resume_id}")
def delete_resume(
    resume_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):

    resume = (
        db.query(Resume)
        .filter(
            Resume.resume_id == resume_id,
            Resume.user_id == current_user.id,
        )
        .first()
    )

    if resume is None:

        raise HTTPException(
            status_code=404,
            detail="Resume not found.",
        )

    db.delete(resume)

    db.commit()

    return {
        "success": True,
        "message": "Resume deleted.",
    }
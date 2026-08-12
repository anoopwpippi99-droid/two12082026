from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.bookmark import Bookmark
from app.models.exam import Exam
from app.models.user import User
from app.schemas.exam import ExamOut
from app.schemas.bookmark import BookmarkStatus
from app.schemas.common import ApiResponse
from app.security.auth import get_current_user
from app.services.exam_service import format_exam_out

router = APIRouter(prefix="/bookmarks", tags=["Bookmarks"])

@router.post("/exam/{exam_id}", response_model=ApiResponse[BookmarkStatus])
def toggle_bookmark(
    exam_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    exam = db.query(Exam).filter(Exam.id == exam_id).first()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found.")

    existing = db.query(Bookmark).filter(
        Bookmark.user_id == current_user.id,
        Bookmark.exam_id == exam_id
    ).first()

    if existing:
        db.delete(existing)
        db.commit()
        return ApiResponse(
            data=BookmarkStatus(is_bookmarked=False, exam_id=exam_id, message="Exam removed from saved list"),
            message="Bookmark removed"
        )
    else:
        new_bookmark = Bookmark(user_id=current_user.id, exam_id=exam_id)
        db.add(new_bookmark)
        db.commit()
        return ApiResponse(
            data=BookmarkStatus(is_bookmarked=True, exam_id=exam_id, message="Exam added to saved list"),
            message="Bookmark added"
        )

@router.delete("/exam/{exam_id}", response_model=ApiResponse[BookmarkStatus])
def remove_bookmark(
    exam_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    bookmark = db.query(Bookmark).filter(
        Bookmark.user_id == current_user.id,
        Bookmark.exam_id == exam_id
    ).first()

    if not bookmark:
        return ApiResponse(
            data=BookmarkStatus(is_bookmarked=False, exam_id=exam_id, message="Exam was not bookmarked"),
            message="Not found"
        )

    db.delete(bookmark)
    db.commit()
    return ApiResponse(
        data=BookmarkStatus(is_bookmarked=False, exam_id=exam_id, message="Exam removed from bookmarks"),
        message="Removed"
    )

@router.get("/me", response_model=ApiResponse[List[ExamOut]])
def get_user_bookmarks(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    bookmarks = db.query(Bookmark).filter(Bookmark.user_id == current_user.id).all()
    exam_ids = {b.exam_id for b in bookmarks}

    exams = db.query(Exam).filter(Exam.id.in_(exam_ids)).all() if exam_ids else []
    
    formatted = [
        format_exam_out(exam, bookmarked_exam_ids=exam_ids)
        for exam in exams
    ]

    # Sort bookmarked exams by nearest exam date
    formatted.sort(key=lambda x: (x["exam_date"] is None, x["exam_date"]))

    return ApiResponse(data=formatted, message="Saved exams retrieved successfully")

from typing import List, Dict, Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.models.bookmark import Bookmark
from app.models.exam import Exam
from app.schemas.common import ApiResponse
from app.security.auth import get_current_user
from app.services.exam_service import format_exam_out

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me/dashboard", response_model=ApiResponse[Dict[str, Any]])
def get_user_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # 1. Fetch user bookmarks
    bookmarks = db.query(Bookmark).filter(Bookmark.user_id == current_user.id).all()
    exam_ids = [b.exam_id for b in bookmarks]

    bookmarked_exams = []
    if exam_ids:
        raw_exams = db.query(Exam).filter(Exam.id.in_(exam_ids)).all()
        bookmarked_exams = [format_exam_out(e, bookmarked_exam_ids=set(exam_ids)) for e in raw_exams]
        bookmarked_exams.sort(key=lambda x: (x["exam_date"] is None, x["exam_date"]))

    # 2. Extract upcoming deadlines specifically for bookmarked exams
    upcoming_deadlines = [
        e for e in bookmarked_exams
        if e.get("days_left_application") is not None and e["days_left_application"] >= 0
    ]
    upcoming_deadlines.sort(key=lambda x: x["days_left_application"])

    # 3. Extract nearest upcoming exam dates
    upcoming_exam_dates = [
        e for e in bookmarked_exams
        if e.get("days_left_exam") is not None and e["days_left_exam"] >= 0
    ]
    upcoming_exam_dates.sort(key=lambda x: x["days_left_exam"])

    return ApiResponse(
        data={
            "user": {
                "id": current_user.id,
                "email": current_user.email,
                "full_name": current_user.full_name,
                "is_admin": current_user.is_admin,
            },
            "saved_exams_count": len(bookmarked_exams),
            "saved_exams": bookmarked_exams,
            "upcoming_deadlines": upcoming_deadlines,
            "upcoming_exam_dates": upcoming_exam_dates,
        },
        message="User dashboard data loaded successfully"
    )

@router.get("/me/bookmarks", response_model=ApiResponse[List[Any]])
def get_user_bookmarks_alias(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    bookmarks = db.query(Bookmark).filter(Bookmark.user_id == current_user.id).all()
    exam_ids = {b.exam_id for b in bookmarks}
    exams = db.query(Exam).filter(Exam.id.in_(exam_ids)).all() if exam_ids else []
    formatted = [format_exam_out(exam, bookmarked_exam_ids=exam_ids) for exam in exams]
    formatted.sort(key=lambda x: (x["exam_date"] is None, x["exam_date"]))
    return ApiResponse(data=formatted, message="Saved exams retrieved")

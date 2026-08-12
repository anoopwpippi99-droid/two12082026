from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.models.bookmark import Bookmark
from app.schemas.exam import ExamOut
from app.schemas.common import PaginatedResponse
from app.security.auth import get_optional_user
from app.services.search_service import search_exams

router = APIRouter(prefix="/search", tags=["Search"])

@router.get("/exams", response_model=PaginatedResponse[ExamOut])
def quick_search_exams(
    q: str = Query(..., min_length=1),
    limit: int = Query(8, ge=1, le=50),
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
):
    bookmarked_ids = set()
    if current_user:
        bookmarks = db.query(Bookmark.exam_id).filter(Bookmark.user_id == current_user.id).all()
        bookmarked_ids = {b[0] for b in bookmarks}

    items, total, total_pages = search_exams(
        db=db,
        q=q,
        page=1,
        page_size=limit,
        bookmarked_exam_ids=bookmarked_ids
    )

    return {
        "data": items,
        "pagination": {
            "page": 1,
            "page_size": limit,
            "total": total,
            "total_pages": total_pages,
        },
        "message": f"Found {total} exams matching '{q}'"
    }

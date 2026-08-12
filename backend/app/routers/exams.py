from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.exam import Exam
from app.models.user import User
from app.models.bookmark import Bookmark
from app.schemas.exam import ExamCreate, ExamUpdate, ExamOut, ExamDetailOut, TimelineMilestone, ExamStats
from app.schemas.common import PaginatedResponse, ApiResponse
from app.security.auth import get_optional_user, get_current_admin
from app.services.exam_service import format_exam_out, get_timeline_milestones, get_exam_stats
from app.services.search_service import search_exams

router = APIRouter(prefix="/exams", tags=["Exams"])

@router.get("", response_model=PaginatedResponse[ExamOut])
def list_exams(
    q: Optional[str] = None,
    category_id: Optional[int] = None,
    category_slug: Optional[str] = None,
    organization: Optional[str] = None,
    status: Optional[str] = None,
    date_filter: Optional[str] = None,
    is_featured: Optional[bool] = None,
    sort_by: str = Query("exam_date", pattern="^(exam_date|application_deadline|updated|name)$"),
    sort_order: str = Query("asc", pattern="^(asc|desc)$"),
    page: int = Query(1, ge=1),
    page_size: int = Query(12, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
):
    # Fetch bookmarked exam ids if user is logged in
    bookmarked_ids = set()
    if current_user:
        bookmarks = db.query(Bookmark.exam_id).filter(Bookmark.user_id == current_user.id).all()
        bookmarked_ids = {b[0] for b in bookmarks}

    items, total, total_pages = search_exams(
        db=db,
        q=q,
        category_id=category_id,
        category_slug=category_slug,
        organization=organization,
        status=status,
        date_filter=date_filter,
        is_featured=is_featured,
        sort_by=sort_by,
        sort_order=sort_order,
        page=page,
        page_size=page_size,
        bookmarked_exam_ids=bookmarked_ids
    )

    return {
        "data": items,
        "pagination": {
            "page": page,
            "page_size": page_size,
            "total": total,
            "total_pages": total_pages,
        },
        "message": "Exams retrieved successfully"
    }

@router.get("/stats", response_model=ApiResponse[ExamStats])
def get_stats(db: Session = Depends(get_db)):
    stats = get_exam_stats(db)
    return ApiResponse(data=stats, message="Statistics retrieved successfully")

@router.get("/timeline", response_model=ApiResponse[List[TimelineMilestone]])
def get_timeline(
    limit: int = Query(15, ge=1, le=50),
    db: Session = Depends(get_db)
):
    milestones = get_timeline_milestones(db, limit=limit)
    return ApiResponse(data=milestones, message="Timeline milestones retrieved")

@router.get("/featured", response_model=ApiResponse[List[ExamOut]])
def get_featured_exams(
    limit: int = Query(6, ge=1, le=20),
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
):
    bookmarked_ids = set()
    if current_user:
        bookmarks = db.query(Bookmark.exam_id).filter(Bookmark.user_id == current_user.id).all()
        bookmarked_ids = {b[0] for b in bookmarks}

    items, _, _ = search_exams(
        db=db,
        is_featured=True,
        page=1,
        page_size=limit,
        bookmarked_exam_ids=bookmarked_ids
    )
    return ApiResponse(data=items, message="Featured exams retrieved")

@router.get("/{id_or_slug}", response_model=ApiResponse[ExamDetailOut])
def get_exam_detail(
    id_or_slug: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
):
    if id_or_slug.isdigit():
        exam = db.query(Exam).filter(Exam.id == int(id_or_slug)).first()
    else:
        exam = db.query(Exam).filter(Exam.slug == id_or_slug).first()

    if not exam:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Examination not found."
        )

    bookmarked_ids = set()
    if current_user:
        bookmarks = db.query(Bookmark.exam_id).filter(Bookmark.user_id == current_user.id).all()
        bookmarked_ids = {b[0] for b in bookmarks}

    formatted = format_exam_out(exam, bookmarked_exam_ids=bookmarked_ids)
    
    # Attach nested syllabi & question papers
    formatted["syllabi"] = exam.syllabi
    formatted["question_papers"] = exam.question_papers

    return ApiResponse(data=formatted, message="Exam details retrieved successfully")

@router.post("", response_model=ApiResponse[ExamOut])
def create_exam(
    exam_in: ExamCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    existing = db.query(Exam).filter(Exam.slug == exam_in.slug).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An exam with this slug already exists."
        )

    new_exam = Exam(**exam_in.dict())
    db.add(new_exam)
    db.commit()
    db.refresh(new_exam)

    formatted = format_exam_out(new_exam)
    return ApiResponse(data=formatted, message="Exam created successfully")

@router.put("/{id}", response_model=ApiResponse[ExamOut])
def update_exam(
    id: int,
    exam_in: ExamUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    exam = db.query(Exam).filter(Exam.id == id).first()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found.")

    update_data = exam_in.dict(exclude_unset=True)
    for field, val in update_data.items():
        setattr(exam, field, val)

    db.commit()
    db.refresh(exam)
    formatted = format_exam_out(exam)
    return ApiResponse(data=formatted, message="Exam updated successfully")

@router.delete("/{id}")
def delete_exam(
    id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    exam = db.query(Exam).filter(Exam.id == id).first()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found.")

    db.delete(exam)
    db.commit()
    return {"message": f"Exam '{exam.name}' deleted successfully"}

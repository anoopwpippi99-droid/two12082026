from datetime import date, timedelta
from typing import Optional, List, Dict, Any, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_, asc, desc

from app.models.exam import Exam
from app.models.category import Category
from app.services.exam_service import calculate_exam_status, format_exam_out

def search_exams(
    db: Session,
    q: Optional[str] = None,
    category_id: Optional[int] = None,
    category_slug: Optional[str] = None,
    organization: Optional[str] = None,
    status: Optional[str] = None,  # APPLICATION_OPEN, APPLICATION_CLOSING_SOON, UPCOMING, EXAM_DATE_ANNOUNCED, etc.
    date_filter: Optional[str] = None,  # this_month, next_3_months, later
    is_featured: Optional[bool] = None,
    sort_by: str = "exam_date",  # exam_date, application_deadline, updated, name
    sort_order: str = "asc",     # asc, desc
    page: int = 1,
    page_size: int = 12,
    bookmarked_exam_ids: Optional[set] = None,
    reference_date: Optional[date] = None
) -> Tuple[List[Dict[str, Any]], int, int]:
    """
    Searches and filters exams with dynamic status evaluation and pagination.
    Returns (items, total_count, total_pages)
    """
    today = reference_date or date.today()
    query = db.query(Exam)

    # Text search
    if q and q.strip():
        search_term = f"%{q.strip().lower()}%"
        query = query.join(Exam.category, isouter=True).filter(
            or_(
                Exam.name.ilike(search_term),
                Exam.short_name.ilike(search_term),
                Exam.organization.ilike(search_term),
                Exam.description.ilike(search_term),
                Category.name.ilike(search_term),
            )
        )

    # Category filter
    if category_id:
        query = query.filter(Exam.category_id == category_id)
    elif category_slug:
        query = query.join(Exam.category).filter(Category.slug == category_slug)

    # Organization filter
    if organization:
        query = query.filter(Exam.organization.ilike(f"%{organization.strip()}%"))

    # Featured filter
    if is_featured is not None:
        query = query.filter(Exam.is_featured == is_featured)

    # Date timeframe filter (based on exam_date or application_end_date)
    if date_filter == "this_month":
        end_of_month = (today.replace(day=28) + timedelta(days=4)).replace(day=1) - timedelta(days=1)
        query = query.filter(
            or_(
                and_(Exam.exam_date >= today, Exam.exam_date <= end_of_month),
                and_(Exam.application_end_date >= today, Exam.application_end_date <= end_of_month)
            )
        )
    elif date_filter == "next_3_months":
        in_3_months = today + timedelta(days=90)
        query = query.filter(
            or_(
                and_(Exam.exam_date >= today, Exam.exam_date <= in_3_months),
                and_(Exam.application_end_date >= today, Exam.application_end_date <= in_3_months)
            )
        )
    elif date_filter == "later":
        in_3_months = today + timedelta(days=90)
        query = query.filter(
            or_(
                Exam.exam_date > in_3_months,
                Exam.expected_exam_start_date > in_3_months
            )
        )

    # Execute and apply status filter in Python (since status is dynamic and date-computed)
    all_exams = query.all()
    
    # Process exams with dynamic status
    formatted_exams = []
    for exam in all_exams:
        item = format_exam_out(exam, bookmarked_exam_ids=bookmarked_exam_ids, reference_date=today)
        
        # Status filtering
        if status and status != "ALL":
            if status == "APPLICATION_OPEN" and item["status"] not in ["APPLICATION_OPEN", "APPLICATION_CLOSING_SOON"]:
                continue
            elif status == "APPLICATION_CLOSING_SOON" and item["status"] != "APPLICATION_CLOSING_SOON":
                continue
            elif status == "UPCOMING" and item["status"] not in ["UPCOMING", "APPLICATION_NOT_STARTED"]:
                continue
            elif status == "EXAM_DATE_ANNOUNCED" and item["status"] != "EXAM_DATE_ANNOUNCED":
                continue
            elif status not in ["APPLICATION_OPEN", "APPLICATION_CLOSING_SOON", "UPCOMING", "EXAM_DATE_ANNOUNCED"]:
                if item["status"] != status:
                    continue

        formatted_exams.append(item)

    # Sorting
    reverse = (sort_order.lower() == "desc")
    if sort_by == "exam_date":
        # Sort exams with dates first (ascending), nulls at end
        formatted_exams.sort(
            key=lambda x: (
                x["exam_date"] is None,
                x["exam_date"] if x["exam_date"] else date(9999, 12, 31)
            ),
            reverse=reverse
        )
    elif sort_by == "application_deadline":
        formatted_exams.sort(
            key=lambda x: (
                x["application_end_date"] is None,
                x["application_end_date"] if x["application_end_date"] else date(9999, 12, 31)
            ),
            reverse=reverse
        )
    elif sort_by == "updated":
        formatted_exams.sort(key=lambda x: x["updated_at"], reverse=reverse)
    elif sort_by == "name":
        formatted_exams.sort(key=lambda x: x["name"].lower(), reverse=reverse)

    total_count = len(formatted_exams)
    total_pages = (total_count + page_size - 1) // page_size if total_count > 0 else 1

    # Pagination slice
    start_idx = (page - 1) * page_size
    end_idx = start_idx + page_size
    paginated_items = formatted_exams[start_idx:end_idx]

    return paginated_items, total_count, total_pages

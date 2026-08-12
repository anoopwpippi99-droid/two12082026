from datetime import date, datetime
from typing import Optional, Tuple, List, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import func, or_, and_

from app.models.exam import Exam
from app.models.category import Category
from app.models.bookmark import Bookmark
from app.schemas.exam import ExamOut, ExamDetailOut, TimelineMilestone, ExamStats

def calculate_exam_status(
    application_start: Optional[date],
    application_end: Optional[date],
    exam_date: Optional[date],
    exam_date_status: Optional[str],
    result_date: Optional[date],
    reference_date: Optional[date] = None
) -> Dict[str, Any]:
    """
    Calculates dynamic exam status based on dates relative to reference_date (defaults to today).
    Returns dict with:
      - status: code string
      - status_label: human readable label
      - status_color: green, yellow, orange, red, indigo, gray, slate
      - days_left_application: int or None
      - days_left_exam: int or None
      - is_urgent: bool
    """
    today = reference_date or date.today()
    
    days_left_app = (application_end - today).days if application_end else None
    days_left_exam = (exam_date - today).days if exam_date else None

    # 1. Result released
    if result_date and result_date <= today:
        return {
            "status": "RESULT_AVAILABLE",
            "status_label": "Result Available",
            "status_color": "indigo",
            "days_left_application": days_left_app,
            "days_left_exam": days_left_exam,
            "is_urgent": False
        }

    # 2. Exam completed
    if exam_date and exam_date < today:
        return {
            "status": "EXAM_COMPLETED",
            "status_label": "Exam Completed",
            "status_color": "gray",
            "days_left_application": days_left_app,
            "days_left_exam": days_left_exam,
            "is_urgent": False
        }

    # 3. Application not started yet
    if application_start and today < application_start:
        days_until_open = (application_start - today).days
        return {
            "status": "APPLICATION_NOT_STARTED",
            "status_label": f"Opens in {days_until_open}d" if days_until_open > 0 else "Opening Soon",
            "status_color": "yellow",
            "days_left_application": days_left_app,
            "days_left_exam": days_left_exam,
            "is_urgent": False
        }

    # 4. Applications currently open
    if application_start and application_end and application_start <= today <= application_end:
        if days_left_app is not None and days_left_app <= 2:
            return {
                "status": "APPLICATION_CLOSING_SOON",
                "status_label": f"Closing in {days_left_app}d (Urgent)",
                "status_color": "red",
                "days_left_application": days_left_app,
                "days_left_exam": days_left_exam,
                "is_urgent": True
            }
        elif days_left_app is not None and days_left_app <= 7:
            return {
                "status": "APPLICATION_CLOSING_SOON",
                "status_label": f"Closing in {days_left_app} days",
                "status_color": "orange",
                "days_left_application": days_left_app,
                "days_left_exam": days_left_exam,
                "is_urgent": True
            }
        else:
            return {
                "status": "APPLICATION_OPEN",
                "status_label": "Applications Open",
                "status_color": "green",
                "days_left_application": days_left_app,
                "days_left_exam": days_left_exam,
                "is_urgent": False
            }

    # 5. Application closed, but exam date is announced / upcoming
    if application_end and today > application_end:
        if exam_date and exam_date >= today:
            return {
                "status": "EXAM_DATE_ANNOUNCED",
                "status_label": "Exam Date Announced",
                "status_color": "indigo",
                "days_left_application": None,
                "days_left_exam": days_left_exam,
                "is_urgent": False
            }
        return {
            "status": "APPLICATION_CLOSED",
            "status_label": "Application Closed",
            "status_color": "slate",
            "days_left_application": None,
            "days_left_exam": days_left_exam,
            "is_urgent": False
        }

    # 6. Exam date announced without application dates or general upcoming
    if exam_date and exam_date >= today:
        return {
            "status": "EXAM_DATE_ANNOUNCED",
            "status_label": "Exam Date Announced",
            "status_color": "indigo",
            "days_left_application": days_left_app,
            "days_left_exam": days_left_exam,
            "is_urgent": False
        }

    # Default fallback
    return {
        "status": "UPCOMING",
        "status_label": "Upcoming Exam",
        "status_color": "yellow",
        "days_left_application": days_left_app,
        "days_left_exam": days_left_exam,
        "is_urgent": False
    }

def format_exam_out(
    exam: Exam,
    bookmarked_exam_ids: Optional[set] = None,
    reference_date: Optional[date] = None
) -> Dict[str, Any]:
    """Helper to serialize an Exam ORM model with computed fields"""
    status_info = calculate_exam_status(
        application_start=exam.application_start_date,
        application_end=exam.application_end_date,
        exam_date=exam.exam_date,
        exam_date_status=exam.exam_date_status,
        result_date=exam.result_date,
        reference_date=reference_date
    )

    is_bookmarked = False
    if bookmarked_exam_ids is not None:
        is_bookmarked = exam.id in bookmarked_exam_ids

    category_data = None
    if exam.category:
        category_data = {
            "id": exam.category.id,
            "name": exam.category.name,
            "slug": exam.category.slug,
            "icon": exam.category.icon,
            "description": exam.category.description,
            "display_order": exam.category.display_order,
            "created_at": exam.category.created_at,
        }

    return {
        "id": exam.id,
        "name": exam.name,
        "short_name": exam.short_name,
        "slug": exam.slug,
        "organization": exam.organization,
        "category_id": exam.category_id,
        "description": exam.description,
        "exam_level": exam.exam_level,
        "exam_type": exam.exam_type,
        "selection_mode": exam.selection_mode,
        "notification_date": exam.notification_date,
        "application_start_date": exam.application_start_date,
        "application_end_date": exam.application_end_date,
        "exam_date": exam.exam_date,
        "exam_date_status": exam.exam_date_status,
        "expected_exam_start_date": exam.expected_exam_start_date,
        "expected_exam_end_date": exam.expected_exam_end_date,
        "expected_exam_text": exam.expected_exam_text,
        "admit_card_date": exam.admit_card_date,
        "result_date": exam.result_date,
        "official_website": exam.official_website,
        "application_url": exam.application_url,
        "notification_url": exam.notification_url,
        "eligibility": exam.eligibility,
        "age_limit": exam.age_limit,
        "education_qualification": exam.education_qualification,
        "application_fee": exam.application_fee,
        "selection_process": exam.selection_process,
        "source_url": exam.source_url,
        "source_name": exam.source_name,
        "source_type": exam.source_type,
        "last_verified_at": exam.last_verified_at,
        "is_verified": exam.is_verified,
        "verified_by": exam.verified_by,
        "is_featured": exam.is_featured,
        "total_vacancies": exam.total_vacancies,
        "created_at": exam.created_at,
        "updated_at": exam.updated_at,
        "status": status_info["status"],
        "status_label": status_info["status_label"],
        "status_color": status_info["status_color"],
        "days_left_application": status_info["days_left_application"],
        "days_left_exam": status_info["days_left_exam"],
        "is_urgent": status_info["is_urgent"],
        "is_bookmarked": is_bookmarked,
        "category": category_data,
    }

def get_timeline_milestones(db: Session, limit: int = 15, reference_date: Optional[date] = None) -> List[Dict[str, Any]]:
    """Builds a chronological list of upcoming important examination dates across the platform"""
    today = reference_date or date.today()
    exams = db.query(Exam).all()
    milestones = []

    for exam in exams:
        cat_name = exam.category.name if exam.category else "Exam"

        # Notification
        if exam.notification_date and exam.notification_date >= today:
            milestones.append({
                "id": f"{exam.id}-notif",
                "exam_id": exam.id,
                "exam_name": exam.name,
                "exam_short_name": exam.short_name,
                "organization": exam.organization,
                "category_name": cat_name,
                "event_type": "NOTIFICATION",
                "event_label": "Official Notification Release",
                "date": exam.notification_date,
                "is_official": exam.source_type == "OFFICIAL",
                "confidence": exam.source_type,
                "days_until": (exam.notification_date - today).days
            })

        # Application Start
        if exam.application_start_date and exam.application_start_date >= today:
            milestones.append({
                "id": f"{exam.id}-app-start",
                "exam_id": exam.id,
                "exam_name": exam.name,
                "exam_short_name": exam.short_name,
                "organization": exam.organization,
                "category_name": cat_name,
                "event_type": "APP_OPEN",
                "event_label": "Application Portal Opens",
                "date": exam.application_start_date,
                "is_official": exam.source_type == "OFFICIAL",
                "confidence": exam.source_type,
                "days_until": (exam.application_start_date - today).days
            })

        # Application Deadline
        if exam.application_end_date and exam.application_end_date >= today:
            milestones.append({
                "id": f"{exam.id}-app-close",
                "exam_id": exam.id,
                "exam_name": exam.name,
                "exam_short_name": exam.short_name,
                "organization": exam.organization,
                "category_name": cat_name,
                "event_type": "APP_CLOSE",
                "event_label": "Application Deadline",
                "date": exam.application_end_date,
                "is_official": exam.source_type == "OFFICIAL",
                "confidence": exam.source_type,
                "days_until": (exam.application_end_date - today).days
            })

        # Exam Date
        if exam.exam_date and exam.exam_date >= today:
            milestones.append({
                "id": f"{exam.id}-exam-date",
                "exam_id": exam.id,
                "exam_name": exam.name,
                "exam_short_name": exam.short_name,
                "organization": exam.organization,
                "category_name": cat_name,
                "event_type": "EXAM_DATE",
                "event_label": "Exam Begins",
                "date": exam.exam_date,
                "is_official": exam.exam_date_status == "ANNOUNCED",
                "confidence": exam.exam_date_status,
                "days_until": (exam.exam_date - today).days
            })

        # Expected Result
        if exam.result_date and exam.result_date >= today:
            milestones.append({
                "id": f"{exam.id}-result",
                "exam_id": exam.id,
                "exam_name": exam.name,
                "exam_short_name": exam.short_name,
                "organization": exam.organization,
                "category_name": cat_name,
                "event_type": "RESULT",
                "event_label": "Expected Result Declaration",
                "date": exam.result_date,
                "is_official": exam.source_type == "OFFICIAL",
                "confidence": exam.source_type,
                "days_until": (exam.result_date - today).days
            })

    # Sort milestones by date ascending
    milestones.sort(key=lambda m: m["date"])
    return milestones[:limit]

def get_exam_stats(db: Session, reference_date: Optional[date] = None) -> Dict[str, int]:
    """Calculate aggregate dashboard statistics"""
    today = reference_date or date.today()
    exams = db.query(Exam).all()
    categories_count = db.query(Category).count()

    total_exams = len(exams)
    apps_open = 0
    apps_closing_soon = 0
    dates_announced = 0

    for exam in exams:
        status_info = calculate_exam_status(
            exam.application_start_date,
            exam.application_end_date,
            exam.exam_date,
            exam.exam_date_status,
            exam.result_date,
            today
        )
        if status_info["status"] == "APPLICATION_OPEN":
            apps_open += 1
        elif status_info["status"] == "APPLICATION_CLOSING_SOON":
            apps_closing_soon += 1
        
        if exam.exam_date_status == "ANNOUNCED" and exam.exam_date and exam.exam_date >= today:
            dates_announced += 1

    return {
        "total_exams": total_exams,
        "applications_open": apps_open,
        "applications_closing_soon": apps_closing_soon,
        "exam_dates_announced": dates_announced,
        "categories_count": categories_count,
    }

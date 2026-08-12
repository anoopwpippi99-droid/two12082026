from datetime import datetime, date
from typing import Optional, List, Dict, Any
from pydantic import BaseModel
from app.schemas.category import CategoryOut
from app.schemas.syllabus import SyllabusOut
from app.schemas.question_paper import QuestionPaperOut

class ExamBase(BaseModel):
    name: str
    short_name: str
    slug: str
    organization: str
    category_id: int
    description: Optional[str] = None

    exam_level: Optional[str] = "National"
    exam_type: Optional[str] = "Recruitment"
    selection_mode: Optional[str] = "Computer Based Test (CBT)"

    notification_date: Optional[date] = None
    application_start_date: Optional[date] = None
    application_end_date: Optional[date] = None

    exam_date: Optional[date] = None
    exam_date_status: Optional[str] = "NOT_AVAILABLE"  # ANNOUNCED, EXPECTED, TENTATIVE, NOT_AVAILABLE
    
    expected_exam_start_date: Optional[date] = None
    expected_exam_end_date: Optional[date] = None
    expected_exam_text: Optional[str] = None

    admit_card_date: Optional[date] = None
    result_date: Optional[date] = None

    official_website: Optional[str] = None
    application_url: Optional[str] = None
    notification_url: Optional[str] = None

    eligibility: Optional[str] = None
    age_limit: Optional[str] = None
    education_qualification: Optional[str] = None
    application_fee: Optional[Dict[str, str]] = None
    selection_process: Optional[List[str]] = None

    source_url: str
    source_name: str
    source_type: Optional[str] = "OFFICIAL"
    last_verified_at: Optional[datetime] = None
    is_verified: Optional[bool] = True
    verified_by: Optional[str] = "System Admin"
    is_featured: Optional[bool] = False
    total_vacancies: Optional[str] = None

class ExamCreate(ExamBase):
    pass

class ExamUpdate(BaseModel):
    name: Optional[str] = None
    short_name: Optional[str] = None
    organization: Optional[str] = None
    category_id: Optional[int] = None
    description: Optional[str] = None
    application_start_date: Optional[date] = None
    application_end_date: Optional[date] = None
    exam_date: Optional[date] = None
    exam_date_status: Optional[str] = None
    expected_exam_text: Optional[str] = None
    official_website: Optional[str] = None
    application_url: Optional[str] = None
    notification_url: Optional[str] = None
    eligibility: Optional[str] = None
    age_limit: Optional[str] = None
    education_qualification: Optional[str] = None
    application_fee: Optional[Dict[str, str]] = None
    selection_process: Optional[List[str]] = None
    source_url: Optional[str] = None
    source_name: Optional[str] = None
    source_type: Optional[str] = None
    is_featured: Optional[bool] = None
    total_vacancies: Optional[str] = None

class ExamOut(ExamBase):
    id: int
    created_at: datetime
    updated_at: datetime

    # Calculated Status & Metrics
    status: str
    status_label: str
    status_color: str  # green, yellow, orange, red, indigo, gray
    days_left_application: Optional[int] = None
    days_left_exam: Optional[int] = None
    is_urgent: bool = False
    is_bookmarked: bool = False

    category: Optional[CategoryOut] = None

    class Config:
        from_attributes = True

class ExamDetailOut(ExamOut):
    syllabi: List[SyllabusOut] = []
    question_papers: List[QuestionPaperOut] = []

class TimelineMilestone(BaseModel):
    id: str
    exam_id: int
    exam_name: str
    exam_short_name: str
    organization: str
    category_name: str
    event_type: str  # NOTIFICATION, APP_OPEN, APP_CLOSE, EXAM_DATE, RESULT
    event_label: str
    date: date
    is_official: bool = True
    confidence: str = "OFFICIAL"
    days_until: int

class ExamStats(BaseModel):
    total_exams: int
    applications_open: int
    applications_closing_soon: int
    exam_dates_announced: int
    categories_count: int

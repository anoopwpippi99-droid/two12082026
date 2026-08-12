from datetime import datetime, date
from sqlalchemy import Column, Integer, String, Text, Date, DateTime, Boolean, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.database import Base

class Exam(Base):
    __tablename__ = "exams"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    short_name = Column(String(100), nullable=False, index=True)
    slug = Column(String(255), unique=True, index=True, nullable=False)
    organization = Column(String(255), nullable=False, index=True)
    category_id = Column(Integer, ForeignKey("categories.id", ondelete="CASCADE"), nullable=False, index=True)
    description = Column(Text, nullable=True)

    # Classification
    exam_level = Column(String(50), default="National")  # National, State
    exam_type = Column(String(100), default="Recruitment")  # Recruitment, Entrance, Eligibility
    selection_mode = Column(String(100), default="Computer Based Test (CBT)")

    # Key Dates
    notification_date = Column(Date, nullable=True)
    application_start_date = Column(Date, nullable=True, index=True)
    application_end_date = Column(Date, nullable=True, index=True)
    
    exam_date = Column(Date, nullable=True, index=True)
    exam_date_status = Column(String(50), default="NOT_AVAILABLE")  # ANNOUNCED, EXPECTED, TENTATIVE, NOT_AVAILABLE
    
    expected_exam_start_date = Column(Date, nullable=True)
    expected_exam_end_date = Column(Date, nullable=True)
    expected_exam_text = Column(String(100), nullable=True)  # e.g., "October - November 2026"

    admit_card_date = Column(Date, nullable=True)
    result_date = Column(Date, nullable=True)

    # Official Links
    official_website = Column(String(500), nullable=True)
    application_url = Column(String(500), nullable=True)
    notification_url = Column(String(500), nullable=True)

    # Eligibility & Fee
    eligibility = Column(Text, nullable=True)
    age_limit = Column(String(255), nullable=True)
    education_qualification = Column(Text, nullable=True)
    application_fee = Column(JSON, nullable=True)  # e.g., {"General/OBC": "₹100", "SC/ST/PwD/Female": "₹0"}
    selection_process = Column(JSON, nullable=True)  # list of stages

    # Source Transparency
    source_url = Column(String(500), nullable=False)
    source_name = Column(String(255), nullable=False)
    source_type = Column(String(50), default="OFFICIAL")  # OFFICIAL, EXPECTED, TENTATIVE, AGGREGATOR
    last_verified_at = Column(DateTime, default=datetime.utcnow)
    is_verified = Column(Boolean, default=True)
    verified_by = Column(String(100), default="System Admin")

    # Meta
    is_featured = Column(Boolean, default=False)
    total_vacancies = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    category = relationship("Category", back_populates="exams")
    syllabi = relationship("Syllabus", back_populates="exam", cascade="all, delete-orphan")
    question_papers = relationship("QuestionPaper", back_populates="exam", cascade="all, delete-orphan")
    bookmarks = relationship("Bookmark", back_populates="exam", cascade="all, delete-orphan")

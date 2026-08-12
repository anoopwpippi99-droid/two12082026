from datetime import datetime
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.database import Base

class QuestionPaper(Base):
    __tablename__ = "question_papers"

    id = Column(Integer, primary_key=True, index=True)
    exam_id = Column(Integer, ForeignKey("exams.id", ondelete="CASCADE"), nullable=False, index=True)
    year = Column(Integer, nullable=False, index=True)
    paper_title = Column(String(255), nullable=False)
    paper_type = Column(String(100), default="Official Paper")  # Official, Shift-1, Solved, Answer Key
    language = Column(String(50), default="English & Hindi")
    shift_details = Column(String(100), nullable=True)  # e.g., "Shift 1 (Morning)"
    source_name = Column(String(255), default="Official Recruitment Portal")
    source_url = Column(String(500), nullable=False)
    file_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    exam = relationship("Exam", back_populates="question_papers")

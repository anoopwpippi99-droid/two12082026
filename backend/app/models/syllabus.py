from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON, DateTime
from sqlalchemy.orm import relationship
from app.database import Base

class Syllabus(Base):
    __tablename__ = "syllabi"

    id = Column(Integer, primary_key=True, index=True)
    exam_id = Column(Integer, ForeignKey("exams.id", ondelete="CASCADE"), nullable=False, index=True)
    subject_name = Column(String(255), nullable=False)
    weightage_percent = Column(Integer, nullable=True)  # e.g., 25%
    total_questions = Column(Integer, nullable=True)
    total_marks = Column(Integer, nullable=True)
    description = Column(Text, nullable=True)
    topics = Column(JSON, nullable=False, default=list)  # list of topic objects or strings
    tier = Column(String(50), default="Tier 1 / Prelims")
    created_at = Column(DateTime, default=datetime.utcnow)

    exam = relationship("Exam", back_populates="syllabi")

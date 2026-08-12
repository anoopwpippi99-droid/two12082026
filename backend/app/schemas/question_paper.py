from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class QuestionPaperBase(BaseModel):
    year: int
    paper_title: str
    paper_type: Optional[str] = "Official Paper"
    language: Optional[str] = "English & Hindi"
    shift_details: Optional[str] = None
    source_name: Optional[str] = "Official Recruitment Portal"
    source_url: str
    file_url: Optional[str] = None

class QuestionPaperCreate(QuestionPaperBase):
    exam_id: int

class QuestionPaperOut(QuestionPaperBase):
    id: int
    exam_id: int
    created_at: datetime

    class Config:
        from_attributes = True

from datetime import datetime
from typing import Optional, List, Any
from pydantic import BaseModel

class SyllabusTopic(BaseModel):
    name: str
    weightage: Optional[str] = None
    subtopics: Optional[List[str]] = []

class SyllabusBase(BaseModel):
    subject_name: str
    weightage_percent: Optional[int] = None
    total_questions: Optional[int] = None
    total_marks: Optional[int] = None
    description: Optional[str] = None
    topics: List[Any] = []
    tier: Optional[str] = "Tier 1 / Prelims"

class SyllabusCreate(SyllabusBase):
    exam_id: int

class SyllabusOut(SyllabusBase):
    id: int
    exam_id: int
    created_at: datetime

    class Config:
        from_attributes = True

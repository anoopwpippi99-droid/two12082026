from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class BookmarkCreate(BaseModel):
    exam_id: int

class BookmarkOut(BaseModel):
    id: int
    user_id: int
    exam_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class BookmarkStatus(BaseModel):
    is_bookmarked: bool
    exam_id: int
    message: str

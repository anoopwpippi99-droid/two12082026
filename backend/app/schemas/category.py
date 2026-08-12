from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class CategoryBase(BaseModel):
    name: str
    slug: str
    icon: Optional[str] = "BookOpen"
    description: Optional[str] = None
    display_order: Optional[int] = 0

class CategoryCreate(CategoryBase):
    pass

class CategoryOut(CategoryBase):
    id: int
    created_at: datetime
    exam_count: Optional[int] = 0

    class Config:
        from_attributes = True

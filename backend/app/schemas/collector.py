from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel

class CollectorLogOut(BaseModel):
    id: int
    collector_name: str
    status: str
    items_found: int
    items_updated: int
    error_message: Optional[str] = None
    executed_at: datetime

    class Config:
        from_attributes = True

class CollectorInfo(BaseModel):
    name: str
    description: str
    source_url: str
    target_category: str
    last_run: Optional[datetime] = None
    last_status: Optional[str] = "IDLE"

class CollectorRunResponse(BaseModel):
    collector_name: str
    status: str
    items_found: int
    items_updated: int
    details: List[str] = []
    message: str

from typing import List, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.collector import CollectorLogOut, CollectorRunResponse
from app.schemas.common import ApiResponse
from app.services.collector_service import CollectorService
from app.security.auth import get_current_admin
from app.models.user import User

router = APIRouter(prefix="/collectors", tags=["Collectors"])

@router.get("", response_model=ApiResponse[List[Any]])
def list_collectors(db: Session = Depends(get_db)):
    collectors = CollectorService.list_collectors(db)
    return ApiResponse(data=collectors, message="Registered collectors retrieved")

@router.post("/run/{collector_key}")
def run_collector(
    collector_key: str,
    db: Session = Depends(get_db),
    # In V1, allow triggering directly or with admin
):
    if collector_key.lower() == "all":
        results = CollectorService.run_all_collectors(db)
        return {"data": results, "message": "All collectors executed successfully"}
    
    result = CollectorService.run_collector(db, collector_key.lower())
    return {"data": result, "message": f"Collector {collector_key} executed"}

@router.get("/logs", response_model=ApiResponse[List[CollectorLogOut]])
def get_collector_logs(db: Session = Depends(get_db)):
    logs = CollectorService.get_logs(db)
    return ApiResponse(data=logs, message="Collector logs retrieved")

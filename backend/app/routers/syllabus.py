from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.syllabus import Syllabus
from app.models.exam import Exam
from app.schemas.syllabus import SyllabusOut, SyllabusCreate
from app.schemas.common import ApiResponse
from app.security.auth import get_current_admin
from app.models.user import User

router = APIRouter(prefix="/syllabus", tags=["Syllabus"])

@router.get("/exam/{exam_id}", response_model=ApiResponse[List[SyllabusOut]])
def get_syllabus_by_exam(exam_id: int, db: Session = Depends(get_db)):
    exam = db.query(Exam).filter(Exam.id == exam_id).first()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found.")
    
    syllabi = db.query(Syllabus).filter(Syllabus.exam_id == exam_id).all()
    return ApiResponse(data=syllabi, message="Syllabus retrieved successfully")

@router.post("", response_model=ApiResponse[SyllabusOut])
def add_syllabus(
    syllabus_in: SyllabusCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    exam = db.query(Exam).filter(Exam.id == syllabus_in.exam_id).first()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found.")

    new_syl = Syllabus(**syllabus_in.dict())
    db.add(new_syl)
    db.commit()
    db.refresh(new_syl)

    return ApiResponse(data=new_syl, message="Syllabus added successfully")

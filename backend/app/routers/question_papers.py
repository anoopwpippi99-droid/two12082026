from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.question_paper import QuestionPaper
from app.models.exam import Exam
from app.schemas.question_paper import QuestionPaperOut, QuestionPaperCreate
from app.schemas.common import ApiResponse
from app.security.auth import get_current_admin
from app.models.user import User

router = APIRouter(prefix="/question-papers", tags=["Question Papers"])

@router.get("/exam/{exam_id}", response_model=ApiResponse[List[QuestionPaperOut]])
def get_question_papers_by_exam(exam_id: int, db: Session = Depends(get_db)):
    exam = db.query(Exam).filter(Exam.id == exam_id).first()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found.")

    papers = db.query(QuestionPaper).filter(QuestionPaper.exam_id == exam_id).order_by(QuestionPaper.year.desc()).all()
    return ApiResponse(data=papers, message="Question papers retrieved successfully")

@router.post("", response_model=ApiResponse[QuestionPaperOut])
def add_question_paper(
    paper_in: QuestionPaperCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    exam = db.query(Exam).filter(Exam.id == paper_in.exam_id).first()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found.")

    new_paper = QuestionPaper(**paper_in.dict())
    db.add(new_paper)
    db.commit()
    db.refresh(new_paper)

    return ApiResponse(data=new_paper, message="Question paper added successfully")

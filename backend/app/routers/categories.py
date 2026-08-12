from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.models.category import Category
from app.models.exam import Exam
from app.schemas.category import CategoryOut
from app.schemas.common import ApiResponse

router = APIRouter(prefix="/categories", tags=["Categories"])

@router.get("", response_model=ApiResponse[List[CategoryOut]])
def get_categories(db: Session = Depends(get_db)):
    categories = db.query(Category).order_by(Category.display_order.asc(), Category.name.asc()).all()
    
    # Calculate exam counts per category
    exam_counts = dict(
        db.query(Exam.category_id, func.count(Exam.id))
        .group_by(Exam.category_id)
        .all()
    )

    result = []
    for cat in categories:
        cat_out = CategoryOut(
            id=cat.id,
            name=cat.name,
            slug=cat.slug,
            icon=cat.icon or "BookOpen",
            description=cat.description,
            display_order=cat.display_order or 0,
            created_at=cat.created_at,
            exam_count=exam_counts.get(cat.id, 0)
        )
        result.append(cat_out)

    return ApiResponse(data=result, message="Categories retrieved successfully")

@router.get("/{id_or_slug}")
def get_category_by_id_or_slug(id_or_slug: str, db: Session = Depends(get_db)):
    if id_or_slug.isdigit():
        category = db.query(Category).filter(Category.id == int(id_or_slug)).first()
    else:
        category = db.query(Category).filter(Category.slug == id_or_slug).first()

    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found."
        )

    exam_count = db.query(Exam).filter(Exam.category_id == category.id).count()

    cat_out = CategoryOut(
        id=category.id,
        name=category.name,
        slug=category.slug,
        icon=category.icon or "BookOpen",
        description=category.description,
        display_order=category.display_order or 0,
        created_at=category.created_at,
        exam_count=exam_count
    )

    return {"data": cat_out, "message": "Category details retrieved"}

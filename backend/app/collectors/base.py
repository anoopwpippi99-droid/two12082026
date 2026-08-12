import abc
import logging
from datetime import datetime, date
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.exam import Exam
from app.models.syllabus import Syllabus
from app.models.question_paper import QuestionPaper
from app.models.collector_log import CollectorLog

logger = logging.getLogger(__name__)

class BaseCollector(abc.ABC):
    """
    Abstract Base Class for all Source-based Exam Data Collectors.
    Enforces the pipeline:
      1. fetch() -> Download source content / official feed
      2. extract() -> Parse raw dates, qualifications, syllabus, papers
      3. validate() -> Ensure data integrity and required attributes
      4. normalize() -> Normalize text, ISO dates, URLs, and attribution
      5. sync_to_db() -> Transactional upsert into database with audit log
    """
    name: str = "BaseCollector"
    description: str = "Base collector class"
    source_name: str = "Official Portal"
    source_url: str = "https://gov.in"
    target_category_slug: str = "other"

    @abc.abstractmethod
    def fetch(self) -> Any:
        """Fetch raw content from official web source or structured API"""
        pass

    @abc.abstractmethod
    def extract(self, raw_data: Any) -> List[Dict[str, Any]]:
        """Parse raw content into structured examination dictionary representations"""
        pass

    def validate(self, item: Dict[str, Any]) -> bool:
        """Validate that all mandatory fields exist and are formatted correctly"""
        required_fields = ["name", "short_name", "slug", "organization", "source_url"]
        for field in required_fields:
            if not item.get(field):
                logger.warning(f"Validation failed for item: missing {field}")
                return False
        return True

    def normalize(self, item: Dict[str, Any]) -> Dict[str, Any]:
        """Normalize attributes, URLs, and assign default verified metadata"""
        normalized = item.copy()
        normalized["source_name"] = normalized.get("source_name", self.source_name)
        normalized["source_url"] = normalized.get("source_url", self.source_url)
        normalized["source_type"] = normalized.get("source_type", "OFFICIAL")
        normalized["last_verified_at"] = datetime.utcnow()
        normalized["is_verified"] = True
        normalized["verified_by"] = f"Collector: {self.name}"
        return normalized

    def sync_to_db(self, db: Session) -> Dict[str, Any]:
        """
        Executes the entire ingestion pipeline and updates database records.
        Returns a summary report dictionary.
        """
        items_found = 0
        items_updated = 0
        log_status = "SUCCESS"
        error_msg = None
        details = []

        try:
            # 1. Fetch raw data
            raw = self.fetch()
            
            # 2. Extract items
            raw_items = self.extract(raw)
            items_found = len(raw_items)

            # Ensure Category exists
            category = db.query(Category).filter(Category.slug == self.target_category_slug).first()
            if not category:
                category = Category(
                    name=self.target_category_slug.replace("-", " ").title(),
                    slug=self.target_category_slug,
                    icon="BookOpen",
                    description=f"{self.target_category_slug.title()} Examinations"
                )
                db.add(category)
                db.commit()
                db.refresh(category)

            # 3. Normalize, Validate & Upsert
            for raw_item in raw_items:
                item_data = self.normalize(raw_item)
                if not self.validate(item_data):
                    details.append(f"Skipped invalid item: {item_data.get('name', 'Unknown')}")
                    continue

                slug = item_data.get("slug")

                # Check if exam already exists
                existing_exam = db.query(Exam).filter(
                    (Exam.slug == slug) | 
                    ((Exam.name == item_data["name"]) & (Exam.organization == item_data["organization"]))
                ).first()

                # Extract nested syllabus & question papers if provided
                syllabi_data = item_data.pop("syllabi", [])
                papers_data = item_data.pop("question_papers", [])

                item_data["category_id"] = category.id

                if existing_exam:
                    # Update fields
                    for key, val in item_data.items():
                        setattr(existing_exam, key, val)
                    existing_exam.updated_at = datetime.utcnow()
                    exam_obj = existing_exam
                    details.append(f"Updated exam: {exam_obj.short_name}")
                else:
                    exam_obj = Exam(**item_data)
                    db.add(exam_obj)
                    db.flush()
                    details.append(f"Created new exam: {exam_obj.short_name}")

                # Upsert Syllabi if present
                if syllabi_data:
                    # Clear existing syllabi to prevent duplicates
                    db.query(Syllabus).filter(Syllabus.exam_id == exam_obj.id).delete()
                    for syl in syllabi_data:
                        syl_obj = Syllabus(exam_id=exam_obj.id, **syl)
                        db.add(syl_obj)

                # Upsert Question Papers if present
                if papers_data:
                    db.query(QuestionPaper).filter(QuestionPaper.exam_id == exam_obj.id).delete()
                    for paper in papers_data:
                        paper_obj = QuestionPaper(exam_id=exam_obj.id, **paper)
                        db.add(paper_obj)

                items_updated += 1

            db.commit()

        except Exception as e:
            db.rollback()
            log_status = "FAILED"
            error_msg = str(e)
            logger.error(f"Collector {self.name} failed: {error_msg}")
            details.append(f"Error: {error_msg}")

        # Record collector audit log
        log_entry = CollectorLog(
            collector_name=self.name,
            status=log_status,
            items_found=items_found,
            items_updated=items_updated,
            error_message=error_msg,
            executed_at=datetime.utcnow()
        )
        db.add(log_entry)
        db.commit()

        return {
            "collector_name": self.name,
            "status": log_status,
            "items_found": items_found,
            "items_updated": items_updated,
            "error_message": error_msg,
            "details": details,
            "message": f"Collector {self.name} completed with status: {log_status}"
        }

from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from app.collectors import REGISTERED_COLLECTORS
from app.models.collector_log import CollectorLog

class CollectorService:
    @staticmethod
    def list_collectors(db: Session) -> List[Dict[str, Any]]:
        """List all available collectors and their last execution status"""
        result = []
        for key, collector in REGISTERED_COLLECTORS.items():
            last_log = (
                db.query(CollectorLog)
                .filter(CollectorLog.collector_name == collector.name)
                .order_by(CollectorLog.executed_at.desc())
                .first()
            )
            result.append({
                "key": key,
                "name": collector.name,
                "description": collector.description,
                "source_name": collector.source_name,
                "source_url": collector.source_url,
                "target_category": collector.target_category_slug,
                "last_run": last_log.executed_at if last_log else None,
                "last_status": last_log.status if last_log else "IDLE",
                "last_items_found": last_log.items_found if last_log else 0,
                "last_items_updated": last_log.items_updated if last_log else 0,
            })
        return result

    @staticmethod
    def run_collector(db: Session, key: str) -> Dict[str, Any]:
        """Execute a single collector by key"""
        if key not in REGISTERED_COLLECTORS:
            return {
                "collector_name": key,
                "status": "FAILED",
                "items_found": 0,
                "items_updated": 0,
                "details": [],
                "error_message": f"Collector '{key}' is not registered.",
                "message": f"Collector '{key}' not found"
            }
        
        collector = REGISTERED_COLLECTORS[key]
        return collector.sync_to_db(db)

    @staticmethod
    def run_all_collectors(db: Session) -> List[Dict[str, Any]]:
        """Execute all registered collectors sequentially"""
        reports = []
        for key, collector in REGISTERED_COLLECTORS.items():
            reports.append(collector.sync_to_db(db))
        return reports

    @staticmethod
    def get_logs(db: Session, limit: int = 20) -> List[CollectorLog]:
        """Get recent collector execution history"""
        return db.query(CollectorLog).order_by(CollectorLog.executed_at.desc()).limit(limit).all()

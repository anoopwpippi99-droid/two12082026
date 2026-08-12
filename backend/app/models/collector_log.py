from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime
from app.database import Base

class CollectorLog(Base):
    __tablename__ = "collector_logs"

    id = Column(Integer, primary_key=True, index=True)
    collector_name = Column(String(100), nullable=False, index=True)
    status = Column(String(50), nullable=False)  # SUCCESS, WARNING, FAILED
    items_found = Column(Integer, default=0)
    items_updated = Column(Integer, default=0)
    error_message = Column(Text, nullable=True)
    executed_at = Column(DateTime, default=datetime.utcnow)

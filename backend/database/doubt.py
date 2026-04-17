from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from datetime import datetime
from database import Base

class Doubt(Base):
    __tablename__ = "doubts"

    id = Column(Integer, primary_key=True)
    question = Column(Text)
    answer = Column(Text, nullable=True)
    subject = Column(String)
    topic = Column(String)

    is_resolved = Column(Boolean, default=False)

    student_id = Column(Integer)
    teacher_id = Column(Integer, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    resolved_at = Column(DateTime, nullable=True)
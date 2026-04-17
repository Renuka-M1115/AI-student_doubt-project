from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from datetime import datetime
from database import Base
file_url = Column(String, nullable=True)


# 👤 USER MODEL
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password = Column(String)
    role = Column(String, default="student")


# ❓ DOUBT MODEL
class Doubt(Base):
    __tablename__ = "doubts"

    id = Column(Integer, primary_key=True, index=True)

    question = Column(Text)
    answer = Column(Text, nullable=True)

    subject = Column(String)
    topic = Column(String)

    is_resolved = Column(Boolean, default=False)

    created_at = Column(DateTime, default=datetime.utcnow)
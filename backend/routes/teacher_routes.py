from fastapi import APIRouter
from database import db
from models.doubt import Doubt

router = APIRouter()

@router.get("/teacher/pending_doubts")
def get_pending_doubts():
    doubts = db.query(Doubt).filter(Doubt.is_resolved == False).all()

    return [
        {
            "id": d.id,
            "question": d.question,
            "subject": d.subject,
            "topic": d.topic,
            "student_id": d.student_id,
            "created_at": d.created_at
        }
        for d in doubts
    ]


@router.get("/teacher/resolved_doubts")
def get_resolved_doubts():
    doubts = db.query(Doubt).filter(Doubt.is_resolved == True).all()

    return [
        {
            "id": d.id,
            "question": d.question,
            "answer": d.answer,
            "subject": d.subject,
            "topic": d.topic,
            "resolved_at": d.resolved_at
        }
        for d in doubts
    ]

@router.get("/teacher/doubts_by_subject")
def filter_by_subject(subject: str):
    doubts = db.query(Doubt).filter(Doubt.subject == subject).all()

    return doubts
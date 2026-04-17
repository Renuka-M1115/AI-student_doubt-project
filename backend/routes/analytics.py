from fastapi import APIRouter
from sqlalchemy import func
from database import db
from models import Doubt
from datetime import datetime


router = APIRouter()

@router.get("/analytics/total_doubts")
def total_doubts():
    count = db.query(Doubt).count()
    return {"total_doubts": count}


@router.get("/analytics/status")
def doubt_status():

    resolved = db.query(Doubt).filter(Doubt.is_resolved == True).count()
    unresolved = db.query(Doubt).filter(Doubt.is_resolved == False).count()

    return {
        "resolved": resolved,
        "unresolved": unresolved
    }



@router.get("/analytics/subjects")
def most_common_subjects():

    result = db.query(
        Doubt.subject,
        func.count(Doubt.id).label("count")
    ).group_by(Doubt.subject).all()

    return [
        {"subject": r.subject, "count": r.count}
        for r in result
    ]

@router.get("/analytics/topics")
def most_common_topics():

    result = db.query(
        Doubt.topic,
        func.count(Doubt.id).label("count")
    ).group_by(Doubt.topic).all()

    return [
        {"topic": r.topic, "count": r.count}
        for r in result
    ]


@router.get("/analytics/avg_resolution_time")
def avg_resolution_time():

    doubts = db.query(Doubt).filter(Doubt.is_resolved == True).all()

    total_time = 0
    count = 0

    for d in doubts:
        if d.resolved_at and d.created_at:
            diff = (d.resolved_at - d.created_at).total_seconds()
            total_time += diff
            count += 1

    if count == 0:
        return {"avg_resolution_time_minutes": 0}

    avg_minutes = (total_time / count) / 60

    return {"avg_resolution_time_minutes": avg_minutes}
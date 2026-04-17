from fastapi import APIRouter
from services.knowledge_base import resolve_doubt

router = APIRouter()

@router.post("/resolve_doubt")
def resolve_doubt_api(doubt_id: int, answer: str):
    return resolve_doubt(doubt_id, answer)
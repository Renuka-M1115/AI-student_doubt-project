from datetime import datetime
from services.ai_engine import add_to_ai_memory

def save_resolved_doubt(question, answer):
    add_to_ai_memory(question, answer)


def resolve_doubt(doubt_id: int, answer: str, teacher_id: int):
    doubt = db.query(Doubt).filter(Doubt.id == doubt_id).first()

    if not doubt:
        return {"error": "Not found"}

    doubt.answer = answer
    doubt.is_resolved = True
    doubt.teacher_id = teacher_id
    doubt.resolved_at = datetime.utcnow()

    # save to knowledge base
    db.execute("""
        INSERT INTO knowledge_base (question, answer, subject, topic)
        VALUES (:q, :a, :s, :t)
    """, {
        "q": doubt.question,
        "a": answer,
        "s": doubt.subject,
        "t": doubt.topic
    })

    db.commit()

    return {"message": "Resolved successfully"}
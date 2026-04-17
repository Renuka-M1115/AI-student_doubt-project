from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime, timedelta
from jose import jwt
from fastapi import WebSocket, WebSocketDisconnect
from database import SessionLocal, engine
from ws_manager import manager
import models

app = FastAPI()

models.Base.metadata.create_all(bind=engine)

# DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# JWT
SECRET_KEY = "mysecretkey123"
ALGORITHM = "HS256"

def create_token(data: dict):
    data["exp"] = datetime.utcnow() + timedelta(hours=2)
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

# SCHEMAS
class UserRequest(BaseModel):
    username: str
    password: str

class DoubtRequest(BaseModel):
    question: str
    subject: str
    topic: str

class ResolveRequest(BaseModel):
    doubt_id: int
    answer: str

# HOME
@app.get("/")
def home():
    return {"msg": "API running"}

# REGISTER
@app.post("/register")
def register(user: UserRequest, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.username == user.username).first()

    if existing:
        raise HTTPException(status_code=400, detail="User exists")

    new_user = models.User(
        username=user.username,
        password=user.password,
        role="student"
    )

    db.add(new_user)
    db.commit()
    return {"msg": "registered"}
def create_access_token(data: dict):
    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(hours=2)
    to_encode.update({"exp": expire})

    token = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return token

# LOGIN (FIXED)
@app.post("/login")
def login(user: UserRequest, db: Session = Depends(get_db)):

    db_user = (
        db.query(models.User)
        .filter(models.User.username == user.username)
        .order_by(models.User.id.desc())   # 🔥 ADD HERE
        .first()
    )

    if not db_user:
        raise HTTPException(status_code=401, detail="User not found")

    if user.password != db_user.password:
        raise HTTPException(status_code=401, detail="Wrong password")

    token = create_access_token({
        "user_id": db_user.id,
        "role": db_user.role
    })

    return {
        "access_token": token,
        "role": db_user.role,
        "username": db_user.username
    }
# DOUBTS
@app.post("/submit_doubt")
def submit_doubt(doubt: DoubtRequest, db: Session = Depends(get_db)):

    new_doubt = models.Doubt(**doubt.dict())
    db.add(new_doubt)
    db.commit()

    return {"msg": "submitted"}

@app.get("/doubts")
def get_doubts(db: Session = Depends(get_db)):
    return db.query(models.Doubt).all()

# RESOLVE
@app.post("/resolve_doubt")
def resolve(data: ResolveRequest, db: Session = Depends(get_db)):

    d = db.query(models.Doubt).filter(models.Doubt.id == data.doubt_id).first()

    if not d:
        raise HTTPException(status_code=404, detail="not found")

    d.answer = data.answer
    d.is_resolved = True

    db.commit()

    return {"msg": "resolved"}


from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        self.active_connections = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def send_message(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()


# 💬 CHAT WEBSOCKET
@app.websocket("/ws/chat")
async def chat_socket(websocket: WebSocket):
    await manager.connect(websocket)

    try:
        while True:
            data = await websocket.receive_text()

            # send to all connected users (teacher + student)
            await manager.broadcast(data)

    except WebSocketDisconnect:
        manager.disconnect(websocket)


# ANALYTICS
@app.get("/analytics")
def analytics(db: Session = Depends(get_db)):

    return {
        "users": db.query(models.User).count(),
        "doubts": db.query(models.Doubt).count(),
        "pending": db.query(models.Doubt).filter(models.Doubt.is_resolved == False).count(),
        "resolved": db.query(models.Doubt).filter(models.Doubt.is_resolved == True).count(),
    }
from fastapi import FastAPI, APIRouter, HTTPException, Request, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
import bcrypt
import jwt as pyjwt
from datetime import datetime, timezone, timedelta

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALGORITHM = "HS256"

app = FastAPI()
api_router = APIRouter(prefix="/api")

# --- Auth Helpers ---

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")

def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))

def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(hours=24),
        "type": "access"
    }
    return pyjwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_admin(request: Request):
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="No autenticado")
    token = auth_header[7:]
    try:
        payload = pyjwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Token inválido")
        user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0})
        if not user or user.get("role") != "admin":
            raise HTTPException(status_code=403, detail="Acceso denegado")
        return user
    except pyjwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expirado")
    except pyjwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token inválido")

# --- Models ---

class LoginRequest(BaseModel):
    email: str
    password: str

class LeadCreate(BaseModel):
    name: str
    email: str
    phone: str = ""
    message: str = ""

class LeadResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    email: str
    phone: str
    message: str
    created_at: str

class AppointmentCreate(BaseModel):
    name: str
    email: str
    phone: str
    date: str
    time_slot: str
    program: str = ""
    notes: str = ""

class AppointmentResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    email: str
    phone: str
    date: str
    time_slot: str
    program: str
    notes: str
    status: str
    created_at: str

class AvailableSlotsResponse(BaseModel):
    date: str
    available_slots: List[str]

class StatusUpdate(BaseModel):
    status: str

# --- Public Endpoints ---

@api_router.get("/")
async def root():
    return {"message": "Healthy Diet API"}

@api_router.post("/leads", response_model=LeadResponse)
async def create_lead(lead: LeadCreate):
    doc = {
        "id": str(uuid.uuid4()),
        "name": lead.name,
        "email": lead.email,
        "phone": lead.phone,
        "message": lead.message,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.leads.insert_one(doc)
    doc.pop("_id", None)
    return doc

@api_router.get("/leads", response_model=List[LeadResponse])
async def get_leads():
    leads = await db.leads.find({}, {"_id": 0}).to_list(1000)
    return leads

@api_router.post("/appointments", response_model=AppointmentResponse)
async def create_appointment(appt: AppointmentCreate):
    existing = await db.appointments.find_one({
        "date": appt.date,
        "time_slot": appt.time_slot,
        "status": {"$ne": "cancelled"}
    }, {"_id": 0})
    if existing:
        raise HTTPException(status_code=409, detail="Este horario ya no está disponible. Por favor, elige otro.")

    doc = {
        "id": str(uuid.uuid4()),
        "name": appt.name,
        "email": appt.email,
        "phone": appt.phone,
        "date": appt.date,
        "time_slot": appt.time_slot,
        "program": appt.program,
        "notes": appt.notes,
        "status": "confirmed",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.appointments.insert_one(doc)
    doc.pop("_id", None)
    return doc

@api_router.get("/available-slots", response_model=AvailableSlotsResponse)
async def get_available_slots(date: str):
    all_slots = [
        "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
        "12:00", "12:30", "16:00", "16:30", "17:00", "17:30",
        "18:00", "18:30", "19:00"
    ]
    booked = await db.appointments.find(
        {"date": date, "status": {"$ne": "cancelled"}},
        {"_id": 0, "time_slot": 1}
    ).to_list(100)
    booked_slots = {b["time_slot"] for b in booked}
    available = [s for s in all_slots if s not in booked_slots]
    return {"date": date, "available_slots": available}

@api_router.get("/appointments", response_model=List[AppointmentResponse])
async def get_appointments():
    appts = await db.appointments.find({}, {"_id": 0}).to_list(1000)
    return appts

# --- Auth Endpoints ---

@api_router.post("/auth/login")
async def login(req: LoginRequest):
    user = await db.users.find_one({"email": req.email.lower()}, {"_id": 0})
    if not user or not verify_password(req.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Email o contraseña incorrectos")
    token = create_access_token(user["id"], user["email"])
    return {
        "token": token,
        "user": {"id": user["id"], "email": user["email"], "name": user["name"], "role": user["role"]}
    }

@api_router.get("/auth/me")
async def get_me(admin=Depends(get_current_admin)):
    return {"id": admin["id"], "email": admin["email"], "name": admin["name"], "role": admin["role"]}

# --- Admin Endpoints ---

@api_router.get("/admin/stats")
async def admin_stats(admin=Depends(get_current_admin)):
    total_appointments = await db.appointments.count_documents({})
    confirmed = await db.appointments.count_documents({"status": "confirmed"})
    cancelled = await db.appointments.count_documents({"status": "cancelled"})
    completed = await db.appointments.count_documents({"status": "completed"})
    total_leads = await db.leads.count_documents({})
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    today_appointments = await db.appointments.count_documents({"date": today, "status": {"$ne": "cancelled"}})
    return {
        "total_appointments": total_appointments,
        "confirmed": confirmed,
        "cancelled": cancelled,
        "completed": completed,
        "total_leads": total_leads,
        "today_appointments": today_appointments
    }

@api_router.get("/admin/appointments")
async def admin_get_appointments(status: Optional[str] = None, admin=Depends(get_current_admin)):
    query = {}
    if status:
        query["status"] = status
    appts = await db.appointments.find(query, {"_id": 0}).sort("date", -1).to_list(1000)
    return appts

@api_router.patch("/admin/appointments/{appt_id}")
async def admin_update_appointment(appt_id: str, update: StatusUpdate, admin=Depends(get_current_admin)):
    result = await db.appointments.update_one(
        {"id": appt_id},
        {"$set": {"status": update.status}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Cita no encontrada")
    updated = await db.appointments.find_one({"id": appt_id}, {"_id": 0})
    return updated

@api_router.delete("/admin/appointments/{appt_id}")
async def admin_delete_appointment(appt_id: str, admin=Depends(get_current_admin)):
    result = await db.appointments.delete_one({"id": appt_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Cita no encontrada")
    return {"message": "Cita eliminada"}

@api_router.get("/admin/leads")
async def admin_get_leads(admin=Depends(get_current_admin)):
    leads = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return leads

@api_router.delete("/admin/leads/{lead_id}")
async def admin_delete_lead(lead_id: str, admin=Depends(get_current_admin)):
    result = await db.leads.delete_one({"id": lead_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead no encontrado")
    return {"message": "Lead eliminado"}

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# --- Admin Seed ---

@app.on_event("startup")
async def seed_admin():
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@healthydiet.es").lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "HealthyAdmin2025!")
    existing = await db.users.find_one({"email": admin_email}, {"_id": 0})
    if not existing:
        await db.users.insert_one({
            "id": str(uuid.uuid4()),
            "email": admin_email,
            "name": "Admin",
            "password_hash": hash_password(admin_password),
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat()
        })
        logger.info(f"Admin user seeded: {admin_email}")
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}}
        )
        logger.info(f"Admin password updated: {admin_email}")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

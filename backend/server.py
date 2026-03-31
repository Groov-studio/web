from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# --- Models ---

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
    date: str  # YYYY-MM-DD
    time_slot: str  # e.g. "10:00"
    program: str = ""  # 4weeks, 8weeks, 12weeks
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

# --- Endpoints ---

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
    # Check if the slot is already booked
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

    # Find booked slots for that date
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

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

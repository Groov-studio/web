from fastapi import FastAPI, APIRouter, HTTPException, Request, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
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

class DaySchedule(BaseModel):
    enabled: bool = False
    start: str = "09:00"
    end: str = "19:00"

class CalendarSettingsUpdate(BaseModel):
    weekly_schedule: Optional[Dict[str, DaySchedule]] = None
    service_duration: Optional[int] = None
    break_duration: Optional[int] = None
    daily_limit: Optional[int] = None

class BlockedSlotCreate(BaseModel):
    date: str
    time: str
    reason: str = ""

class BlockedDateCreate(BaseModel):
    date: str
    reason: str = ""

class RecurringBlockCreate(BaseModel):
    day_of_week: str
    time: str
    reason: str = ""

DEFAULT_CALENDAR_SETTINGS = {
    "id": "default",
    "weekly_schedule": {
        "monday": {"enabled": True, "start": "09:00", "end": "19:00"},
        "tuesday": {"enabled": True, "start": "09:00", "end": "19:00"},
        "wednesday": {"enabled": True, "start": "09:00", "end": "19:00"},
        "thursday": {"enabled": True, "start": "09:00", "end": "19:00"},
        "friday": {"enabled": True, "start": "09:00", "end": "19:00"},
        "saturday": {"enabled": True, "start": "09:00", "end": "14:00"},
        "sunday": {"enabled": False, "start": "09:00", "end": "14:00"},
    },
    "service_duration": 30,
    "break_duration": 15,
    "daily_limit": 10,
    "blocked_slots": [],
    "blocked_dates": [],
    "recurring_blocks": [],
}

DAY_INDEX_MAP = {
    0: "monday", 1: "tuesday", 2: "wednesday", 3: "thursday",
    4: "friday", 5: "saturday", 6: "sunday",
}

async def get_calendar_settings():
    settings = await db.calendar_settings.find_one({"id": "default"}, {"_id": 0})
    if not settings:
        await db.calendar_settings.insert_one({**DEFAULT_CALENDAR_SETTINGS})
        settings = {**DEFAULT_CALENDAR_SETTINGS}
    return settings

def generate_time_slots(start: str, end: str, duration: int, break_dur: int) -> List[str]:
    """Generate time slots between start and end with duration + break intervals."""
    slots = []
    sh, sm = map(int, start.split(":"))
    eh, em = map(int, end.split(":"))
    start_min = sh * 60 + sm
    end_min = eh * 60 + em
    current = start_min
    step = duration + break_dur
    while current + duration <= end_min:
        h, m = divmod(current, 60)
        slots.append(f"{h:02d}:{m:02d}")
        current += step
    return slots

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

    # Upsert lead by email — only creates if doesn't exist, updates name/phone if it does
    email_lower = appt.email.strip().lower()
    existing_lead = await db.leads.find_one({"email": email_lower}, {"_id": 0})
    if not existing_lead:
        lead_doc = {
            "id": str(uuid.uuid4()),
            "name": appt.name,
            "email": email_lower,
            "phone": appt.phone,
            "message": appt.notes,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.leads.insert_one(lead_doc)
    else:
        update_fields = {}
        if appt.name and appt.name != existing_lead.get("name"):
            update_fields["name"] = appt.name
        if appt.phone and appt.phone != existing_lead.get("phone"):
            update_fields["phone"] = appt.phone
        if update_fields:
            await db.leads.update_one({"email": email_lower}, {"$set": update_fields})

    return doc

@api_router.get("/available-slots", response_model=AvailableSlotsResponse)
async def get_available_slots(date: str):
    settings = await get_calendar_settings()

    # Parse date to get day of week
    try:
        date_obj = datetime.strptime(date, "%Y-%m-%d")
    except ValueError:
        raise HTTPException(status_code=400, detail="Formato de fecha inválido. Usa YYYY-MM-DD")

    day_name = DAY_INDEX_MAP[date_obj.weekday()]
    day_schedule = settings["weekly_schedule"].get(day_name, {"enabled": False})

    # Check if day is enabled
    if not day_schedule.get("enabled", False):
        return {"date": date, "available_slots": []}

    # Check if date is fully blocked
    blocked_dates = {bd["date"] for bd in settings.get("blocked_dates", [])}
    if date in blocked_dates:
        return {"date": date, "available_slots": []}

    # Generate all possible slots
    all_slots = generate_time_slots(
        day_schedule["start"],
        day_schedule["end"],
        settings.get("service_duration", 30),
        settings.get("break_duration", 15)
    )

    # Remove manually blocked slots for this date
    blocked_slot_times = {bs["time"] for bs in settings.get("blocked_slots", []) if bs["date"] == date}

    # Remove recurring blocks for this day
    recurring_block_times = {rb["time"] for rb in settings.get("recurring_blocks", []) if rb["day_of_week"] == day_name}

    all_slots = [s for s in all_slots if s not in blocked_slot_times and s not in recurring_block_times]

    # Remove already booked slots
    booked = await db.appointments.find(
        {"date": date, "status": {"$ne": "cancelled"}},
        {"_id": 0, "time_slot": 1}
    ).to_list(100)
    booked_slots = {b["time_slot"] for b in booked}
    available = [s for s in all_slots if s not in booked_slots]

    # Check daily limit
    daily_limit = settings.get("daily_limit", 10)
    booked_count = await db.appointments.count_documents({"date": date, "status": {"$ne": "cancelled"}})
    if booked_count >= daily_limit:
        return {"date": date, "available_slots": []}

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

# --- Calendar Settings Endpoints ---

@api_router.get("/admin/calendar-settings")
async def admin_get_calendar_settings(admin=Depends(get_current_admin)):
    return await get_calendar_settings()

@api_router.put("/admin/calendar-settings")
async def admin_update_calendar_settings(update: CalendarSettingsUpdate, admin=Depends(get_current_admin)):
    settings = await get_calendar_settings()
    update_dict = {}
    if update.weekly_schedule is not None:
        update_dict["weekly_schedule"] = {k: v.model_dump() for k, v in update.weekly_schedule.items()}
    if update.service_duration is not None:
        update_dict["service_duration"] = update.service_duration
    if update.break_duration is not None:
        update_dict["break_duration"] = update.break_duration
    if update.daily_limit is not None:
        update_dict["daily_limit"] = update.daily_limit
    if update_dict:
        await db.calendar_settings.update_one({"id": "default"}, {"$set": update_dict})
    updated = await db.calendar_settings.find_one({"id": "default"}, {"_id": 0})
    return updated

@api_router.post("/admin/calendar-settings/blocked-slots")
async def admin_add_blocked_slot(slot: BlockedSlotCreate, admin=Depends(get_current_admin)):
    entry = {"id": str(uuid.uuid4()), "date": slot.date, "time": slot.time, "reason": slot.reason}
    await db.calendar_settings.update_one({"id": "default"}, {"$push": {"blocked_slots": entry}})
    return entry

@api_router.delete("/admin/calendar-settings/blocked-slots/{slot_id}")
async def admin_remove_blocked_slot(slot_id: str, admin=Depends(get_current_admin)):
    await db.calendar_settings.update_one({"id": "default"}, {"$pull": {"blocked_slots": {"id": slot_id}}})
    return {"message": "Bloqueo eliminado"}

@api_router.post("/admin/calendar-settings/blocked-dates")
async def admin_add_blocked_date(bd: BlockedDateCreate, admin=Depends(get_current_admin)):
    entry = {"id": str(uuid.uuid4()), "date": bd.date, "reason": bd.reason}
    await db.calendar_settings.update_one({"id": "default"}, {"$push": {"blocked_dates": entry}})
    return entry

@api_router.delete("/admin/calendar-settings/blocked-dates/{date_id}")
async def admin_remove_blocked_date(date_id: str, admin=Depends(get_current_admin)):
    await db.calendar_settings.update_one({"id": "default"}, {"$pull": {"blocked_dates": {"id": date_id}}})
    return {"message": "Fecha bloqueada eliminada"}

@api_router.post("/admin/calendar-settings/recurring-blocks")
async def admin_add_recurring_block(rb: RecurringBlockCreate, admin=Depends(get_current_admin)):
    entry = {"id": str(uuid.uuid4()), "day_of_week": rb.day_of_week, "time": rb.time, "reason": rb.reason}
    await db.calendar_settings.update_one({"id": "default"}, {"$push": {"recurring_blocks": entry}})
    return entry

@api_router.delete("/admin/calendar-settings/recurring-blocks/{block_id}")
async def admin_remove_recurring_block(block_id: str, admin=Depends(get_current_admin)):
    await db.calendar_settings.update_one({"id": "default"}, {"$pull": {"recurring_blocks": {"id": block_id}}})
    return {"message": "Bloqueo recurrente eliminado"}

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

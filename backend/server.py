from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone

from curriculum import LANGUAGES, CURRICULUM, get_language_meta


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Aquila API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class Language(BaseModel):
    model_config = ConfigDict(extra="ignore")
    code: str
    name: str
    flag: str
    bcp47: str
    greeting: str


class Exercise(BaseModel):
    model_config = ConfigDict(extra="ignore")
    type: str  # "listen" | "speak" | "build"
    phrase: str
    translation: str
    phonetic: Optional[str] = None
    options: Optional[List[str]] = None
    accepted: Optional[List[str]] = None
    target_words: Optional[List[str]] = None
    distractors: Optional[List[str]] = None


class Unit(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    icon: str
    exercises: List[Exercise]


class ProgressPayload(BaseModel):
    device_id: str
    language: str
    unit_id: str
    exercise_index: int
    correct: bool
    xp_earned: int = 0


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"app": "Aquila", "message": "Soar into a new language."}


@api_router.get("/languages", response_model=List[Language])
async def list_languages():
    return LANGUAGES


@api_router.get("/curriculum/{lang_code}", response_model=List[Unit])
async def get_curriculum(lang_code: str):
    if lang_code not in CURRICULUM:
        raise HTTPException(status_code=404, detail="Language not found")
    return CURRICULUM[lang_code]


@api_router.get("/languages/{lang_code}", response_model=Language)
async def get_language(lang_code: str):
    meta = get_language_meta(lang_code)
    if not meta:
        raise HTTPException(status_code=404, detail="Language not found")
    return meta


@api_router.post("/progress")
async def record_progress(payload: ProgressPayload):
    """Optional server-side progress tracking (progress is primarily in localStorage)."""
    doc = payload.model_dump()
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.progress.insert_one(doc)
    return {"ok": True}


@api_router.get("/progress/{device_id}")
async def get_progress(device_id: str):
    rows = await db.progress.find({"device_id": device_id}, {"_id": 0}).to_list(1000)
    return rows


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

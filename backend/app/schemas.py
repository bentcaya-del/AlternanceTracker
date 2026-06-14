from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, ConfigDict, EmailStr

# les statuts possibles pour une candidature
ALLOWED_STATUSES = ["a_postuler", "postule", "entretien", "refuse", "offre"]


# --- Auth ---
class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: EmailStr

    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# --- Applications ---
class ApplicationBase(BaseModel):
    company: str
    title: str
    url: Optional[str] = None
    source: Optional[str] = None
    status: str = "a_postuler"
    notes: Optional[str] = None


class ApplicationCreate(ApplicationBase):
    pass


class ApplicationUpdate(BaseModel):
    company: Optional[str] = None
    title: Optional[str] = None
    url: Optional[str] = None
    source: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None


class ApplicationOut(ApplicationBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


# --- Stats ---
class StatusCount(BaseModel):
    status: str
    count: int


class WeeklyCount(BaseModel):
    week: str
    count: int


class StatsOut(BaseModel):
    total: int
    by_status: List[StatusCount]
    per_week: List[WeeklyCount]
    conversion_rate: float

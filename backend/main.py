"""
Goon API — Simple Python backend (FastAPI-compatible)

Mirrors the Next.js API routes for waitlist and founding member applications.
Stores data in-memory. For demo/preview purposes.

Usage:
    pip install fastapi uvicorn
    uvicorn main:app --reload --port 8000

Endpoints:
    POST /api/waitlist  — submit email to waitlist
    POST /api/apply     — submit founding member application
"""

import uuid
import datetime
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional

app = FastAPI(title="Goon API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

waitlist: list[dict] = []
applications: list[dict] = []


class WaitlistRequest(BaseModel):
    email: EmailStr


class ApplicationRequest(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    instagram: Optional[str] = ""
    why: str


@app.post("/api/waitlist")
async def submit_waitlist(req: WaitlistRequest):
    existing = next((e for e in waitlist if e["email"] == req.email), None)
    if existing:
        return {"message": "Already on waitlist", "entry": existing}

    entry = {
        "id": str(uuid.uuid4()),
        "email": req.email,
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "source": "landing_page",
    }
    waitlist.append(entry)
    return {"message": "Added to waitlist", "entry": entry}


@app.post("/api/apply")
async def submit_application(req: ApplicationRequest):
    entry = {
        "id": str(uuid.uuid4()),
        "name": req.name,
        "email": req.email,
        "phone": req.phone or "",
        "instagram": req.instagram or "",
        "why": req.why,
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "status": "pending",
    }
    applications.append(entry)
    return {"message": "Application received", "entry": entry}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

import os
from typing import Optional

from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from supabase import create_client, Client
from groq import Groq

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env", override=True)

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")

if not SUPABASE_URL or not SUPABASE_ANON_KEY:
    raise RuntimeError("Missing SUPABASE_URL or SUPABASE_ANON_KEY in backend/.env")

app = FastAPI(
    title="NeuroBloom API",
    description="A role-based learning and developmental activity platform",
    version="1.0.0",
)

origins = [
    item.strip()
    for item in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
    if item.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

groq_client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

VALID_ROLES = {"child", "parent", "therapist", "admin"}


def get_supabase(token: str) -> Client:
    """Create a Supabase client whose database requests use the user's JWT."""
    client = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)
    client.postgrest.auth(token)
    return client


def get_context(authorization: Optional[str] = Header(default=None)):
    """Verify the access token and load the caller's database profile."""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Bearer token required")

    token = authorization.split(" ", 1)[1].strip()
    if not token:
        raise HTTPException(status_code=401, detail="Empty access token")

    try:
        auth_client = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)
        auth_response = auth_client.auth.get_user(token)
        user = auth_response.user

        if not user:
            raise HTTPException(status_code=401, detail="Invalid session")

        db = get_supabase(token)
        profile_response = (
            db.table("profiles")
            .select("id,full_name,role,created_at")
            .eq("id", user.id)
            .maybe_single()
            .execute()
        )

        profile = profile_response.data
        if not profile:
            raise HTTPException(
                status_code=403,
                detail="User profile not found. Please sign out and sign in again.",
            )

        if profile["role"] not in VALID_ROLES:
            raise HTTPException(status_code=403, detail="Invalid account role")

        return {"user": user, "profile": profile, "db": db}

    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=401, detail="Authentication failed")


def require_roles(*roles):
    def checker(context=Depends(get_context)):
        if context["profile"]["role"] not in roles:
            raise HTTPException(
                status_code=403,
                detail="Your account role cannot perform this action",
            )
        return context
    return checker


def can_access_child(db: Client, child_id: str) -> bool:
    try:
        result = db.rpc(
            "can_access_child",
            {"cid": child_id},
        ).execute()
        return bool(result.data)
    except Exception:
        return False


class SessionCreate(BaseModel):
    child_id: str
    activity_id: Optional[str] = None
    score: int = Field(ge=0, le=100)
    duration_seconds: int = Field(default=0, ge=0, le=7200)
    feedback: Optional[str] = Field(default=None, max_length=1000)


class AIRequest(BaseModel):
    child_id: Optional[str] = None
    category: str = Field(default="general", max_length=80)
    goal: str = Field(default="Suggest a suitable learning activity", max_length=500)
    age: Optional[int] = Field(default=None, ge=1, le=25)
    recent_scores: list[int] = Field(default_factory=list, max_length=20)


@app.get("/")
def root():
    return {
        "application": "NeuroBloom",
        "status": "online",
        "version": "1.0.0",
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "supabase_configured": bool(SUPABASE_URL and SUPABASE_ANON_KEY),
        "groq_configured": groq_client is not None,
    }


@app.get("/api/me")
def get_me(context=Depends(get_context)):
    return {
        "user": {
            "id": context["user"].id,
            "email": context["user"].email,
        },
        "profile": context["profile"],
    }


@app.get("/api/dashboard")
def dashboard(context=Depends(get_context)):
    db = context["db"]
    user = context["user"]
    role = context["profile"]["role"]

    try:
        activities = (
            db.table("activities")
            .select("id,title,description,category,difficulty,duration_minutes")
            .eq("is_active", True)
            .execute()
            .data
        )

        children = []
        if role == "child":
            children = (
                db.table("children")
                .select("id,display_name,age")
                .eq("user_id", user.id)
                .execute()
                .data
            )
        elif role == "parent":
            links = (
                db.table("guardian_children")
                .select("child_id")
                .eq("guardian_id", user.id)
                .execute()
                .data
            )
            ids = [item["child_id"] for item in links]
            if ids:
                children = (
                    db.table("children")
                    .select("id,display_name,age")
                    .in_("id", ids)
                    .execute()
                    .data
                )
        elif role == "therapist":
            links = (
                db.table("therapist_children")
                .select("child_id")
                .eq("therapist_id", user.id)
                .execute()
                .data
            )
            ids = [item["child_id"] for item in links]
            if ids:
                children = (
                    db.table("children")
                    .select("id,display_name,age")
                    .in_("id", ids)
                    .execute()
                    .data
                )
        elif role == "admin":
            children = (
                db.table("children")
                .select("id,display_name,age")
                .limit(100)
                .execute()
                .data
            )

        return {
            "role": role,
            "activities": activities or [],
            "children": children or [],
            "message": "Welcome to your NeuroBloom dashboard",
        }

    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Dashboard error: {str(exc)}")


@app.get("/api/activities")
def list_activities(context=Depends(get_context)):
    try:
        response = (
            context["db"].table("activities")
            .select("*")
            .eq("is_active", True)
            .order("created_at")
            .execute()
        )
        return {"activities": response.data or []}
    except Exception:
        raise HTTPException(status_code=500, detail="Could not load activities")


@app.post("/api/sessions")
def create_session(
    payload: SessionCreate,
    context=Depends(require_roles("child", "parent", "admin")),
):
    db = context["db"]

    if not can_access_child(db, payload.child_id):
        raise HTTPException(status_code=403, detail="You cannot access this child")

    try:
        response = db.table("game_sessions").insert({
            "child_id": payload.child_id,
            "activity_id": payload.activity_id,
            "score": payload.score,
            "duration_seconds": payload.duration_seconds,
            "feedback": payload.feedback,
        }).execute()

        return {
            "message": "Activity session saved",
            "session": response.data[0] if response.data else None,
        }
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Could not save session: {str(exc)}")


@app.get("/api/progress/{child_id}")
def get_progress(
    child_id: str,
    context=Depends(get_context),
):
    db = context["db"]

    if not can_access_child(db, child_id):
        raise HTTPException(status_code=403, detail="You cannot access this child's progress")

    try:
        response = (
            db.table("game_sessions")
            .select("id,activity_id,score,duration_seconds,feedback,completed_at")
            .eq("child_id", child_id)
            .order("completed_at", desc=True)
            .limit(100)
            .execute()
        )

        sessions = response.data or []
        scores = [s["score"] for s in sessions if s.get("score") is not None]

        return {
            "child_id": child_id,
            "total_sessions": len(sessions),
            "average_score": round(sum(scores) / len(scores), 1) if scores else 0,
            "sessions": sessions,
        }
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Progress error: {str(exc)}")


@app.post("/api/ai/recommend")
def ai_recommend(
    payload: AIRequest,
    context=Depends(get_context),
):
    if not groq_client:
        raise HTTPException(status_code=503, detail="AI service is not configured")

    if payload.child_id and not can_access_child(context["db"], payload.child_id):
        raise HTTPException(status_code=403, detail="You cannot access this child's data")

    # Only use supplied learning context. Do not send names, emails or identifiers.
    scores = [max(0, min(100, score)) for score in payload.recent_scores]

    prompt = f"""
You are NeuroBloom's supportive educational activity assistant.
Suggest safe, inclusive, age-appropriate learning activities.
Do not diagnose, make medical claims, or label a child.
Do not claim that an activity treats or cures a condition.
Encourage adult supervision and professional guidance when appropriate.

Age: {payload.age if payload.age is not None else "Not specified"}
Learning category: {payload.category}
Goal: {payload.goal}
Recent activity scores: {scores if scores else "Not provided"}

Return:
1. One encouraging opening sentence.
2. Two practical activity suggestions.
3. One simple way a parent or educator can support the activity.
Keep the response concise and positive.
"""

    try:
        completion = groq_client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {
                    "role": "system",
                    "content": "You are a careful, supportive educational assistant.",
                },
                {"role": "user", "content": prompt},
            ],
            temperature=0.5,
            max_tokens=500,
        )

        answer = completion.choices[0].message.content

        return {
            "recommendation": answer,
            "model": GROQ_MODEL,
            "disclaimer": "Educational suggestions only; not a diagnosis or medical advice.",
        }

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="The AI service could not generate a recommendation. Please try again.",
        )


@app.get("/api/parent/children")
def parent_children(
    context=Depends(require_roles("parent", "admin")),
):
    db = context["db"]
    user_id = context["user"].id

    try:
        if context["profile"]["role"] == "admin":
            response = db.table("children").select("*").limit(100).execute()
            return {"children": response.data or []}

        links = (
            db.table("guardian_children")
            .select("child_id")
            .eq("guardian_id", user_id)
            .execute()
            .data
        )

        ids = [item["child_id"] for item in links]
        if not ids:
            return {"children": []}

        response = (
            db.table("children")
            .select("id,display_name,age,created_at")
            .in_("id", ids)
            .execute()
        )
        return {"children": response.data or []}

    except Exception:
        raise HTTPException(status_code=500, detail="Could not load linked children")


@app.get("/api/therapist/children")
def therapist_children(
    context=Depends(require_roles("therapist", "admin")),
):
    db = context["db"]
    user_id = context["user"].id

    try:
        if context["profile"]["role"] == "admin":
            response = db.table("children").select("*").limit(100).execute()
            return {"children": response.data or []}

        links = (
            db.table("therapist_children")
            .select("child_id")
            .eq("therapist_id", user_id)
            .execute()
            .data
        )

        ids = [item["child_id"] for item in links]
        if not ids:
            return {"children": []}

        response = (
            db.table("children")
            .select("id,display_name,age")
            .in_("id", ids)
            .execute()
        )
        return {"children": response.data or []}

    except Exception:
        raise HTTPException(status_code=500, detail="Could not load assigned children")


@app.get("/api/admin/users")
def admin_users(context=Depends(require_roles("admin"))):
    try:
        response = (
            context["db"].table("profiles")
            .select("id,full_name,role,created_at")
            .order("created_at", desc=True)
            .limit(200)
            .execute()
        )
        return {"users": response.data or []}
    except Exception:
        raise HTTPException(status_code=500, detail="Could not load users")

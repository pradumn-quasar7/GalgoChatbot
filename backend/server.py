"""
Galgotias University AI Chatbot - Backend Server
================================================
FastAPI-based backend with Groq AI integration,
semantic search over knowledge base, and chat history support.

Author: Antigravity AI
Version: 1.1.0  (Groq Edition — llama-3.3-70b-versatile)
"""

import json
import os
import re
import time
import uuid
from datetime import datetime
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel

# ── Groq import ─────────────────────────────────────────────────────────────
try:
    from groq import Groq
    GROQ_AVAILABLE = True
except ImportError:
    GROQ_AVAILABLE = False
    print("⚠️  groq package not installed. pip install groq  — Running in fallback mode.")

# ── Groq configuration ───────────────────────────────────────────────────────
# API key is hardcoded; override anytime with GROQ_API_KEY environment variable
GROQ_API_KEY_DEFAULT = ""  # Set GROQ_API_KEY as environment variable on your hosting platform
GROQ_MODEL           = "llama-3.3-70b-versatile"  # alternatives: mixtral-8x7b-32768, llama3-8b-8192

# ── Load knowledge base ──────────────────────────────────────────────────────
BASE_DIR = Path(__file__).parent.parent
KB_PATH  = BASE_DIR / "data" / "knowledge_base.json"

with open(KB_PATH, "r", encoding="utf-8") as f:
    KNOWLEDGE_BASE = json.load(f)

# Flatten KB into searchable text chunks
def flatten_kb(obj, prefix=""):
    """Recursively convert nested KB into list of (key_path, text) tuples."""
    chunks = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            chunks.extend(flatten_kb(v, f"{prefix}.{k}" if prefix else k))
    elif isinstance(obj, list):
        for item in obj:
            if isinstance(item, str):
                chunks.append((prefix, item))
            elif isinstance(item, dict):
                chunks.extend(flatten_kb(item, prefix))
    elif isinstance(obj, str):
        chunks.append((prefix, obj))
    elif isinstance(obj, (int, float)):
        chunks.append((prefix, str(obj)))
    return chunks

KB_CHUNKS = flatten_kb(KNOWLEDGE_BASE)

# ── In-memory session store ──────────────────────────────────────────────────
# In production, use Redis or a database
sessions: dict = {}

RATE_LIMIT: dict = {}       # ip -> [timestamps]
RATE_LIMIT_WINDOW = 60      # seconds
RATE_LIMIT_MAX    = 30      # requests per window (generous for demo)

# ── FastAPI app ──────────────────────────────────────────────────────────────
app = FastAPI(
    title="Galgotias University Chatbot API",
    description="AI-powered customer support chatbot for Galgotias University (Groq Edition)",
    version="1.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # In production, restrict to your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Pydantic models ───────────────────────────────────────────────────────────
class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None
    language: Optional[str] = "en"

class ChatResponse(BaseModel):
    response: str
    session_id: str
    timestamp: str
    source: str  # "groq-ai" | "fallback"

class FeedbackRequest(BaseModel):
    session_id: str
    message_index: int
    rating: int  # 1-5

# ── Helper functions ─────────────────────────────────────────────────────────
def get_rate_limit_key(request: Request) -> str:
    return request.client.host if request.client else "unknown"

def check_rate_limit(ip: str) -> bool:
    now = time.time()
    if ip not in RATE_LIMIT:
        RATE_LIMIT[ip] = []
    RATE_LIMIT[ip] = [t for t in RATE_LIMIT[ip] if now - t < RATE_LIMIT_WINDOW]
    if len(RATE_LIMIT[ip]) >= RATE_LIMIT_MAX:
        return False
    RATE_LIMIT[ip].append(now)
    return True

def semantic_search(query: str, top_k: int = 10) -> str:
    """Simple keyword-based search over KB chunks (no embedding needed)."""
    query_lower = query.lower()
    query_words = set(re.findall(r'\w+', query_lower))

    scored = []
    for key_path, text in KB_CHUNKS:
        text_lower = text.lower()
        key_lower  = key_path.lower()
        score = 0
        for word in query_words:
            if len(word) > 2:
                if word in text_lower:
                    score += 2
                if word in key_lower:
                    score += 1
        if score > 0:
            scored.append((score, key_path, text))

    scored.sort(key=lambda x: -x[0])
    results = [f"[{kp}] {txt}" for _, kp, txt in scored[:top_k]]
    return "\n".join(results)

def build_fallback_response(query: str) -> str:
    """Rule-based fallback when Groq is unavailable."""
    q = query.lower()

    if any(w in q for w in ["admission", "apply", "application", "how to join", "enroll", "प्रवेश"]):
        return (
            "🎓 **Admission Process at Galgotias University:**\n\n"
            "1. Visit **admissions.galgotiasuniversity.edu.in**\n"
            "2. Register and fill the application form\n"
            "3. Upload required documents (marksheets, ID, photos)\n"
            "4. Pay application fee\n"
            "5. Appear for counselling / submit JEE/CUET/GU-SAT scores\n"
            "6. Receive offer letter & confirm admission by paying fee\n\n"
            "📧 Email: registrar@galgotiasuniversity.edu.in\n"
            "🌐 Website: www.galgotiasuniversity.edu.in\n\n"
            "Would you like details about specific programs or eligibility criteria?"
        )

    if any(w in q for w in ["fee", "fees", "cost", "tuition", "फीस", "charge"]):
        return (
            "💰 **Approximate Fee Structure at Galgotias University:**\n\n"
            "• **B.Tech**: ₹1,50,000 – ₹2,25,000/year\n"
            "• **MBA**: ₹1,50,000 – ₹2,00,000/year\n"
            "• **BBA**: ₹1,00,000 – ₹1,50,000/year\n"
            "• **BCA/MCA**: ₹80,000 – ₹1,20,000/year\n"
            "• **BA/B.Sc/B.Com**: ₹60,000 – ₹1,00,000/year\n"
            "• **Hostel** (with meals): ₹70,000 – ₹1,00,000/year\n\n"
            "⚠️ *Fees are approximate. Contact admissions for exact figures.*\n\n"
            "Would you like info about scholarships? We have up to 100% fee waivers! 🎉"
        )

    if any(w in q for w in ["scholarship", "waiver", "financial aid", "छात्रवृत्ति"]):
        return (
            "🏆 **Scholarships at Galgotias University:**\n\n"
            "• **Merit Scholarship**: Up to 100% waiver for 90%+ in Class 12\n"
            "• **GU-SAT Scholarship**: Full tuition waiver for top scorers\n"
            "• **Sports Scholarship**: For national/state level athletes\n"
            "• **Academic Excellence**: 10–25% fee reduction for top performers\n\n"
            "**Government Schemes:**\n"
            "• UP State Scholarship | Bihar Student Credit Card\n"
            "• SC/ST/OBC grants | Education loans (SBI, PNB, BOB)\n\n"
            "Apply at admissions.galgotiasuniversity.edu.in 🌟"
        )

    if any(w in q for w in ["placement", "job", "package", "salary", "recruit", "प्लेसमेंट"]):
        return (
            "💼 **Placement Highlights 2026:**\n\n"
            "• 🏢 **1200+** Organizations Recruited\n"
            "• 💰 **₹60 LPA** Highest Package\n"
            "• 📊 **₹5.4 LPA** Average Package\n"
            "• ⭐ **300+** Niche/Premium Offers\n\n"
            "**Top Recruiters:** TCS, Infosys, Amazon, Microsoft, Google, Deloitte, Goldman Sachs...\n\n"
            "Want to know about internship opportunities too?"
        )

    if any(w in q for w in ["hostel", "accommodation", "stay", "room", "mess", "हॉस्टल"]):
        return (
            "🏠 **Hostel Facilities at Galgotias University:**\n\n"
            "Separate hostels for **Boys** and **Girls** with:\n"
            "• 24/7 Wi-Fi & CCTV surveillance\n"
            "• AC & Non-AC room options\n"
            "• Hygienic mess (veg + non-veg)\n"
            "• Laundry, indoor games, TV room\n\n"
            "**Fee (approx including meals):**\n"
            "• Boys: ₹70,000 – ₹90,000/year\n"
            "• Girls: ₹80,000 – ₹1,00,000/year"
        )

    if any(w in q for w in ["location", "address", "where", "contact", "reach", "पता"]):
        return (
            "📍 **Galgotias University:**\n\n"
            "Plot No.2, Sector 17-A, Yamuna Expressway\n"
            "Opposite Buddha International Circuit\n"
            "Greater Noida, UP – 203201\n\n"
            "📧 registrar@galgotiasuniversity.edu.in\n"
            "🌐 www.galgotiasuniversity.edu.in"
        )

    if any(w in q for w in ["course", "program", "degree", "btech", "mba", "mca", "bca", "bba", "bsc", "llb", "phd"]):
        return (
            "📚 **Programs at Galgotias University:**\n\n"
            "• Engineering: B.Tech CSE/AI/ECE/ME | M.Tech | Ph.D\n"
            "• Management: BBA | MBA | EMBA\n"
            "• Computer Apps: BCA | MCA\n"
            "• Law: BA LLB | BBA LLB (5-year) | LLM\n"
            "• Sciences: B.Sc | M.Sc | Forensic | Pharmacy | Nursing\n\n"
            "Which program interests you? I can provide more details! 🎓"
        )

    return (
        "👋 I'm **GalgoBot**, your Galgotias University assistant!\n\n"
        "Ask me about Admissions, Fees, Scholarships, Courses, Placements, Hostel, or Campus Life! 😊"
    )

def get_ai_response(user_message: str, history: list, language: str = "en") -> tuple:
    """Get response from Groq LLM or fall back to rule-based KB."""
    if not GROQ_AVAILABLE:
        return build_fallback_response(user_message), "fallback"

    # Use env var if set, otherwise default key
    api_key = os.getenv("GROQ_API_KEY", GROQ_API_KEY_DEFAULT)
    if not api_key:
        return build_fallback_response(user_message), "fallback"

    try:
        client = Groq(api_key=api_key)

        # Semantic search over KB for relevant context
        context = semantic_search(user_message, top_k=15)

        # Build system message
        system_msg = SYSTEM_PROMPT.format(knowledge_context=context)
        if language == "hi":
            system_msg += "\n\nIMPORTANT: The user is asking in Hindi. Please respond in Hindi."

        # Compose messages: system + last 10 exchanges + current
        messages = [{"role": "system", "content": system_msg}]
        for msg in history[-20:]:
            messages.append(msg)
        messages.append({"role": "user", "content": user_message})

        # Call Groq
        response = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=messages,
            max_tokens=800,
            temperature=0.7,
        )

        answer = response.choices[0].message.content
        return answer, "groq-ai"

    except Exception as e:
        print(f"Groq error: {e}")
        return build_fallback_response(user_message), "fallback"

# ── Routes ────────────────────────────────────────────────────────────────────
@app.get("/")
async def root():
    api_key = os.getenv("GROQ_API_KEY", GROQ_API_KEY_DEFAULT)
    return {
        "service": "Galgotias University Chatbot API",
        "version": "1.1.0",
        "status": "running",
        "ai_provider": "Groq" if GROQ_AVAILABLE else "Fallback",
        "ai_model": GROQ_MODEL if GROQ_AVAILABLE else "rule-based",
        "ai_available": GROQ_AVAILABLE and bool(api_key),
    }

@app.get("/health")
async def health():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

@app.post("/api/chat", response_model=ChatResponse)
async def chat(req: ChatRequest, request: Request):
    # Rate limiting
    ip = get_rate_limit_key(request)
    if not check_rate_limit(ip):
        raise HTTPException(
            status_code=429,
            detail="Too many requests. Please wait a moment before sending another message."
        )

    # Validate input
    message = req.message.strip()
    if not message:
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    if len(message) > 2000:
        raise HTTPException(status_code=400, detail="Message too long (max 2000 chars)")

    # Session management
    session_id = req.session_id or str(uuid.uuid4())
    if session_id not in sessions:
        sessions[session_id] = []

    history = sessions[session_id]

    # Get AI / fallback response
    response_text, source = get_ai_response(message, history, req.language or "en")

    # Update session history
    history.append({"role": "user", "content": message})
    history.append({"role": "assistant", "content": response_text})

    # Trim history (keep last 40 messages)
    if len(history) > 40:
        sessions[session_id] = history[-40:]

    return ChatResponse(
        response=response_text,
        session_id=session_id,
        timestamp=datetime.utcnow().isoformat(),
        source=source,
    )

@app.delete("/api/session/{session_id}")
async def clear_session(session_id: str):
    """Clear chat history for a session."""
    if session_id in sessions:
        del sessions[session_id]
    return {"message": "Session cleared", "session_id": session_id}

@app.get("/api/session/{session_id}/history")
async def get_history(session_id: str):
    """Get chat history for a session."""
    history = sessions.get(session_id, [])
    return {"session_id": session_id, "history": history, "count": len(history)}

@app.post("/api/feedback")
async def submit_feedback(req: FeedbackRequest):
    """Submit feedback for a response."""
    print(f"Feedback: session={req.session_id} msg_idx={req.message_index} rating={req.rating}")
    return {"message": "Thank you for your feedback!", "status": "received"}

@app.get("/api/kb/search")
async def search_kb(q: str):
    """Debug: search the knowledge base."""
    results = semantic_search(q, top_k=5)
    return {"query": q, "results": results}

# ── Entry point ───────────────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    api_key = os.getenv("GROQ_API_KEY", GROQ_API_KEY_DEFAULT)
    print("🚀 Starting Galgotias University Chatbot Backend...")
    print(f"📚 Knowledge base loaded: {len(KB_CHUNKS)} chunks")
    print(f"🤖 AI Mode: {'Groq → ' + GROQ_MODEL if (GROQ_AVAILABLE and api_key) else 'Fallback (rule-based)'}")
    uvicorn.run("server:app", host="0.0.0.0", port=8000)

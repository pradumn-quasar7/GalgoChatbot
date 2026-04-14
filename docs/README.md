# 🎓 Galgotias University AI Support Chatbot

A fully functional, production-ready AI-powered customer support chatbot for Galgotias University. Built with FastAPI (Python) backend, vanilla JavaScript frontend, and seamlessly embeddable in any website.

---

## 🗂️ Project Structure

```
galgotias-chatbot/
├── backend/
│   ├── server.py              # FastAPI backend with OpenAI + fallback
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── index.html             # Demo/showcase page + embedded widget
│   ├── style.css              # Full design system + chatbot widget styles
│   ├── chatbot.js             # Chatbot widget logic (self-contained)
│   └── galgobot-embed.js      # Single-script embed for any website
├── data/
│   └── knowledge_base.json    # Structured GU knowledge base (366+ chunks)
├── docs/
│   └── README.md              # This file
├── .env.example               # Environment variable template
└── start-backend.sh           # One-command start script
```

---

## 🚀 Quick Start

### 1. Clone / Open the Project
```bash
cd /path/to/galgotias-chatbot
```

### 2. Set Up Backend
```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate          # Mac/Linux
# venv\Scripts\activate           # Windows

# Install dependencies
pip install -r backend/requirements.txt
```

### 3. Configure Environment (Optional – for OpenAI)
```bash
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
export OPENAI_API_KEY="sk-your-key-here"
```

### 4. Start Backend
```bash
cd backend
python3 server.py
# Server running at: http://localhost:8000
# API Docs at:       http://localhost:8000/docs
```

### 5. Serve Frontend
```bash
cd frontend
python3 -m http.server 3000
# Open: http://localhost:3000
```

---

## 🧠 AI Modes

The chatbot works in **two modes**:

### 🤖 OpenAI Mode (Recommended)
When `OPENAI_API_KEY` is set:
- Uses `gpt-4o-mini` (cost-effective) or `gpt-4o` (best quality)
- Context-aware multi-turn conversations
- Semantic search over knowledge base
- Handle any nuanced question

### 📚 Fallback Mode (No API Key Required)
When no API key is set — **still fully functional**:
- Built-in rule-based responses
- 15+ topic categories covered
- Rich, formatted responses with emojis
- Works 100% offline

---

## 🔌 Embed on Any Website

### Option 1: Single Script Tag
```html
<!-- Add before </body> on any website -->
<script
  src="https://your-cdn.com/galgobot-embed.js"
  data-api="https://your-backend.com/api/chat"
  data-primary="#4f46e5"
  data-bot-name="GalgoBot"
></script>
```

### Option 2: Copy Widget Files
Copy `style.css`, `chatbot.js`, and paste the widget HTML from `index.html` into your site.

### Option 3: iFrame
```html
<iframe
  src="https://your-chatbot-host.com/widget"
  style="position:fixed;bottom:20px;right:20px;border:none;z-index:9999"
  width="400" height="600"
></iframe>
```

---

## 📡 Backend API Reference

### `POST /api/chat`
Send a message and get a response.
```json
// Request
{
  "message": "What is the fee for B.Tech CSE?",
  "session_id": "optional-uuid-for-conversation-history",
  "language": "en"  // "en" or "hi"
}

// Response
{
  "response": "💰 **Fee Structure at Galgotias University**...",
  "session_id": "uuid-v4",
  "timestamp": "2026-04-07T17:00:00Z",
  "source": "ai"  // or "fallback"
}
```

### `DELETE /api/session/{session_id}`
Clear conversation history.

### `GET /api/session/{session_id}/history`
Get full conversation history.

### `POST /api/feedback`
Submit thumbs up/down rating.

### `GET /api/kb/search?q=query`
Debug endpoint to search knowledge base.

---

## 🗂️ Knowledge Base Categories

The `data/knowledge_base.json` covers:

| Category | Details |
|----------|---------|
| 🎓 Admissions | Step-by-step process, entrance exams, documents |
| 💰 Fee Structure | All UG, PG, Ph.D programs + hostel fees |
| 🏆 Scholarships | Merit, sports, GU-SAT, government schemes |
| 📚 Programs | 100+ courses across 20+ schools |
| 💼 Placements | Stats, recruiters, CPDD, internships |
| 🏠 Campus Life | Hostel, sports, clubs, facilities |
| 🔬 Research | Ph.D, publications, patents, centres |
| 📅 Academics | Calendar, examination, NEP 2020 |
| 📍 Contact | Address, email, how to reach |
| 🌍 International | Foreign student admissions, visa support |

---

## 🚢 Deployment Guide

### Backend — Render / Railway / Fly.io

**Render:**
1. Push code to GitHub
2. New Web Service → connect repo
3. Build Command: `pip install -r backend/requirements.txt`
4. Start Command: `cd backend && uvicorn server:app --host 0.0.0.0 --port $PORT`
5. Add environment variable: `OPENAI_API_KEY=sk-...`

**Dockerfile** (add to `backend/`):
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY . .
RUN pip install -r backend/requirements.txt
EXPOSE 8000
CMD ["uvicorn", "backend.server:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Frontend — Netlify / Vercel / GitHub Pages

**Netlify:**
1. Drag the `frontend/` folder to netlify.com/drop
2. Done! Get your URL.

**GitHub Pages:**
```bash
# In frontend/ directory
git init && git add . && git commit -m "deploy"
gh repo create galgotias-chatbot-frontend --public --push
# Enable GitHub Pages in repo settings
```

**Update API URL in `chatbot.js`:**
```javascript
const CONFIG = {
  API_URL: "https://your-backend.onrender.com/api/chat",
  ...
};
```

---

## 🔒 Security & Performance

- **Rate Limiting**: 20 requests/minute per IP (configurable)
- **CORS**: Configurable allowed origins
- **Input Validation**: Max 2000 chars, empty check
- **Session Management**: Auto-cleanup, max 40 messages
- **Error Handling**: Graceful fallback on API failure
- **No auth needed**: Stateless per-session design

---

## 🧪 Testing the API

```bash
# Test basic chat
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is the placement package?"}'

# Test health
curl http://localhost:8000/health

# Test KB search
curl "http://localhost:8000/api/kb/search?q=scholarship"
```

---

## ⭐ Bonus Features Implemented

- ✅ **Hindi/English toggle** — Switch language mid-conversation
- ✅ **Typing animation** — Realistic 3-dot indicator
- ✅ **Quick suggestion chips** — One-click common questions
- ✅ **Session history** — Context-aware follow-up questions
- ✅ **Markdown rendering** — Bold, italics, code in responses
- ✅ **Rate limiting** — Prevents abuse
- ✅ **Mobile responsive** — Works on all devices
- ✅ **Offline fallback** — Works without OpenAI key
- ✅ **Embeddable** — Single script tag integration
- ✅ **Clear chat** — Reset conversation
- ✅ **Public JS API** — `window.galgoChat.open()` etc.

---

## 📞 Contact

For queries about Galgotias University:
- 🌐 www.galgotiasuniversity.edu.in
- 📧 registrar@galgotiasuniversity.edu.in
- 🎓 admissions.galgotiasuniversity.edu.in

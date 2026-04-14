#!/bin/bash
# ─────────────────────────────────────────────
# Galgotias University Chatbot - Backend Start
# ─────────────────────────────────────────────

echo "🚀 Setting up Galgotias Chatbot Backend..."

# Create and activate virtual environment
if [ ! -d "venv" ]; then
    python3 -m venv venv
    echo "✅ Virtual environment created"
fi

source venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

echo ""
echo "⚙️  Starting server..."
echo "📡 API available at: http://localhost:8000"
echo "📖 Docs available at: http://localhost:8000/docs"
echo ""

# Set OpenAI API key (replace with your actual key)
# export OPENAI_API_KEY="sk-your-openai-key-here"

cd backend && python3 server.py

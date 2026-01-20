from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
import os
import requests
from openai import OpenAI

router = APIRouter()

# ------------------ OpenAI Client ------------------
api_key = os.environ.get("OPENAI_API_KEY")
if not api_key:
    raise RuntimeError("OPENAI_API_KEY not set")

client = OpenAI(api_key=api_key)

# ------------------ Models ------------------
class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str

# ------------------ Real Data Functions ------------------
def get_current_date():
    return datetime.now().strftime("%d %B %Y")

def get_current_time():
    return datetime.now().strftime("%H:%M:%S")

def get_microsoft_ceo():
    url = "https://en.wikipedia.org/api/rest_v1/page/summary/Microsoft"
    try:
        res = requests.get(url, timeout=5)
        data = res.json()
        if "Satya Nadella" in data.get("extract", ""):
            return "Satya Nadella"
        return "Information not available"
    except:
        return "Information not available"

# ------------------ System Prompt ------------------
SYSTEM_PROMPT = """
You are a Stock Market, Finance, and Programming Assistant.

Rules:
- Explain concepts clearly and simply
- Answer stock market, finance, and coding questions
- Do NOT give guaranteed buy/sell advice
- Do NOT promise profits
"""

# ------------------ Chat Route ------------------
@router.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    msg = req.message.lower()

    # ---------- REAL TIME (NO AI) ----------
    if "date" in msg:
        return {"reply": f"Today's date is {get_current_date()}."}

    if "time" in msg:
        return {"reply": f"Current time is {get_current_time()}."}

    if "ceo" in msg and "microsoft" in msg:
        ceo = get_microsoft_ceo()
        return {"reply": f"The current CEO of Microsoft is {ceo}."}

    # ---------- BLOCK GUARANTEED ADVICE ----------
    if "guarantee" in msg or "sure profit" in msg:
        return {
            "reply": "I cannot provide guaranteed buy or sell advice. Stock markets involve risk."
        }

    # ---------- AI FOR CONCEPTS ----------
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": req.message}
            ],
            temperature=0.4
        )

        reply = response.choices[0].message.content
        return {"reply": reply}

    except Exception as e:
        print("OpenAI Error:", e)
        return {
            "reply": "AI service is currently unavailable. Please try again later."
        }

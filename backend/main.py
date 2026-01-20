from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf

from auth import router as auth_router
from chatbot import router as chatbot_router

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # for demo/project
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers (IMPORTANT PREFIX)
app.include_router(auth_router, prefix="/auth", tags=["Auth"])
app.include_router(chatbot_router, prefix="/chatbot", tags=["Chatbot"])

@app.get("/")
async def root():
    return {"status": "Backend running"}

@app.get("/stock/microsoft")
async def get_microsoft_stock():
    ticker = yf.Ticker("MSFT")
    hist = ticker.history(period="6mo")

    data = []
    for date, row in hist.iterrows():
        data.append({
            "Date": date.strftime("%Y-%m-%d"),
            "Open": row["Open"],
            "High": row["High"],
            "Low": row["Low"],
            "Close": row["Close"],
            "Volume": row["Volume"]
        })

    return data

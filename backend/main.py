from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for project/demo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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

import yfinance as yf

def get_msft_data():
    stock = yf.Ticker("MSFT")

    info = stock.info
    history = stock.history(period="1mo")

    return {
        "symbol": "MSFT",
        "company": info.get("shortName"),
        "currentPrice": info.get("currentPrice"),
        "change": info.get("regularMarketChange"),
        "changePercent": info.get("regularMarketChangePercent"),
        "marketCap": info.get("marketCap"),
        "volume": info.get("volume"),
        "history": [
            {
                "date": str(date.date()),
                "price": row["Close"]
            }
            for date, row in history.iterrows()
        ]
    }

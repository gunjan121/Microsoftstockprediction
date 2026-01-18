import yfinance as yf

def get_msft_data():
    stock = yf.Ticker("MSFT")
    data = stock.history(period="1d", interval="1m")

    latest = data.iloc[-1]

    return {
        "open": float(latest["Open"]),
        "high": float(latest["High"]),
        "low": float(latest["Low"]),
        "close": float(latest["Close"]),
        "volume": int(latest["Volume"])
    }

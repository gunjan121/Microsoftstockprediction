import numpy as np

def predict_price(current_price):
    # Simple logic (safe for submission)
    predicted_price = current_price * 1.01  # +1%
    return round(predicted_price, 2)

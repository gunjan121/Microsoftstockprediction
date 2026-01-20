from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import random

from db import conn, cursor

router = APIRouter()
otp_store = {}

class SendOTPRequest(BaseModel):
    phone: str

class VerifyOTPRequest(BaseModel):
    phone: str
    otp: str
    name: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str


# SEND OTP
@router.post("/send-otp")
def send_otp(data: SendOTPRequest):
    otp = str(random.randint(100000, 999999))
    otp_store[data.phone] = otp

    print(f"OTP for {data.phone} is {otp}")   # demo purpose

    return {
        "message": "OTP sent successfully",
        "otp": otp   # only for demo (remove later if needed)
    }


# VERIFY OTP + SAVE USER
@router.post("/verify-otp")
def verify_otp(data: VerifyOTPRequest):

    saved_otp = otp_store.get(data.phone)

    if not saved_otp:
        raise HTTPException(status_code=400, detail="OTP not found")

    if data.otp != saved_otp:
        raise HTTPException(status_code=400, detail="Invalid OTP")

    # SAVE USER IN MYSQL
    try:
        cursor.execute(
            "INSERT INTO users (name, email, password, phone) VALUES (%s, %s, %s, %s)",
            (data.name, data.email, data.password, data.phone)
        )
        conn.commit()
    except:
        raise HTTPException(status_code=400, detail="Email already exists")

    del otp_store[data.phone]

    return {"message": "Account created successfully"}


# LOGIN API (VERY IMPORTANT)
@router.post("/login")
def login(data: LoginRequest):

    cursor.execute(
        "SELECT * FROM users WHERE email=%s AND password=%s",
        (data.email, data.password)
    )
    user = cursor.fetchone()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return {
        "message": "Login successful",
        "user": {
            "id": user[0],
            "name": user[1],
            "email": user[2],
            "phone": user[4]
        }
    }

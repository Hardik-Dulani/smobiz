
# app/schemas/auth.py

from pydantic import BaseModel

class LoginRequest(BaseModel):
    phone_number: str


class VerifyLoginRequest(BaseModel):
    phone_number: str
    otp: str
class SendOtpRequest(BaseModel):
    phone_number: str


class VerifyOtpRequest(BaseModel):
    phone_number: str
    otp: str


class RegisterRequest(BaseModel):
    full_name: str
    phone_number: str
    email: str | None = None
    business_name: str
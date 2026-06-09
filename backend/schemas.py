# Location: backend/schemas.py
from pydantic import BaseModel, EmailStr

# What we expect the React Native app to send us
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str # "customer" or "provider"

# What we will send back to the React Native app (notice we do NOT send the password back)
class UserResponse(BaseModel):
    id: int
    email: str
    role: str

    class Config:
        from_attributes = True

        # Location: backend/schemas.py

# ... (keep your existing code above this) ...

# What we expect when a user logs in
class UserLogin(BaseModel):
    email: EmailStr
    password: str

# What we send back (The VIP Wristband)
class Token(BaseModel):
    access_token: str
    token_type: str
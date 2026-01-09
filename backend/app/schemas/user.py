from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


class Login(BaseModel):
    email: EmailStr
    password: str

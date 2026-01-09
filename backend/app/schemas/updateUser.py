from pydantic import BaseModel

class UserUpdate(BaseModel):
    username: str | None = None
    email: str | None = None
    bio: str | None = None
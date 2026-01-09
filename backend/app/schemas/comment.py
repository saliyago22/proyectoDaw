from pydantic import BaseModel
from typing import Optional


class CommentCreate(BaseModel):
    content: str
    deal_id: int
    parent_id: Optional[int] = None

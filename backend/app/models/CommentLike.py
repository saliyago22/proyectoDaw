from sqlalchemy import Column, Integer, ForeignKey
from app.database import Base

class CommentLike(Base):
    __tablename__ = "comment_likes"

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        primary_key=True
    )

    comment_id = Column(
        Integer,
        ForeignKey("comments.id", ondelete="CASCADE"),
        primary_key=True
    )

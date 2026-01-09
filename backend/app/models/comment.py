from sqlalchemy import Column, Integer, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class Comment(Base):
    __tablename__ = "comments"

    id = Column(Integer, primary_key=True, index=True)

    content = Column(Text, nullable=False)

    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    deal_id = Column(Integer, ForeignKey("deals.id", ondelete="CASCADE"))

    parent_id = Column(Integer, ForeignKey("comments.id"), nullable=True)

    likes_count = Column(Integer, default=0)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # RELACIONES
    user = relationship("User", back_populates="comments")
    deal = relationship("Deal", back_populates="comments")

    replies = relationship(
        "Comment",
        back_populates="parent",
        cascade="all, delete-orphan",
    )

    parent = relationship(
        "Comment",
        remote_side=[id],
        back_populates="replies",
    )
    
    likes = relationship(
        "CommentLike",
        cascade="all, delete-orphan"
    )

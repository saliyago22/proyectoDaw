from sqlalchemy import Column, Integer, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class Favorite(Base):
    __tablename__ = "favorites"

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        primary_key=True
    )

    deal_id = Column(
        Integer,
        ForeignKey("deals.id", ondelete="CASCADE"),
        primary_key=True
    )

    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        UniqueConstraint("user_id", "deal_id", name="unique_deal_favorite"),
    )

    # RELACIONES
    user = relationship("User", back_populates="favorites")
    deal = relationship("Deal", back_populates="favorites")

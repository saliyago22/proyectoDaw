from sqlalchemy import JSON, Column, Integer, String, Text, Numeric, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class Deal(Base):
    __tablename__ = "deals"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text)
    image = Column(Text, nullable=False)
    product_url = Column(Text)
    price_current = Column(Numeric(10, 2), nullable=False)
    price_old = Column(Numeric(10, 2))
    discount_percent = Column(Integer)
    heat = Column(Integer, default=0)
    category = Column(String(50))
    is_featured = Column(Boolean, default=False)
    posted_at = Column(DateTime, default=datetime.utcnow)
    author_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    highlights = Column(JSON, default=list)
    overview = Column(JSON, default=list)

    # RELACIONES
    author = relationship("User", back_populates="deals")
    comments = relationship("Comment", back_populates="deal", cascade="all, delete-orphan")
    favorites = relationship("Favorite", back_populates="deal", cascade="all, delete-orphan")

    images = relationship(
        "DealImage",
        back_populates="deal",
        cascade="all, delete"
    )
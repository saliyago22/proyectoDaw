from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class DealImage(Base):
    __tablename__ = "deal_images"

    id = Column(Integer, primary_key=True)
    deal_id = Column(Integer, ForeignKey("deals.id"), nullable=False)
    image_path = Column(String, nullable=False)
    position = Column(Integer, default=0)

    deal = relationship("Deal", back_populates="images")

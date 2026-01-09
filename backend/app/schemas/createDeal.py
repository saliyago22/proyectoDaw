from pydantic import BaseModel
from typing import List, Optional

class DealCreate(BaseModel):
    title: str
    description: str
    category: str
    product_url: str

    priceCurrent: float
    priceOld: Optional[float] = None
    discountPercent: Optional[int] = None

    image: Optional[str] = None
    previewImages: Optional[List[str]] = []
    highlights: Optional[str] = None
    overview: Optional[str] = None

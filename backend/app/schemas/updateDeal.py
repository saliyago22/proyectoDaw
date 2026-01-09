from pydantic import BaseModel

class DealUpdate(BaseModel):
    title: str
    description: str
    category: str
    product_url: str

    priceCurrent: float
    priceOld: float | None = None
    discountPercent: int | None = None

    image: str | None = None
    highlights: str | None = None
    overview: str | None = None

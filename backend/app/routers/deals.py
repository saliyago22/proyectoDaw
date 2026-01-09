import uuid
from app.auth.dependencies import get_current_user
from app.models.comment import Comment
from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, UploadFile
from sqlalchemy.orm import Session, joinedload
from app.database import get_db
from app.models.deal import Deal
from app.models.dealImages import DealImage
from app.models.favorite import Favorite
from app.models.user import User
from app.schemas.createDeal import DealCreate
from app.schemas.updateDeal import DealUpdate
from pathlib import Path
import shutil
from app.auth.permissions import require_admin

router = APIRouter(prefix="/deals", tags=["Deals"])

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

@router.get("/search")
def search_deals(
    q: str | None = Query(None, description="Texto de búsqueda"),
    min_price: float | None = None,
    max_price: float | None = None,
    featured: bool | None = None,
    limit: int = 20,
    offset: int = 0,
    db: Session = Depends(get_db),
):
    query = (
        db.query(Deal)
        .options(joinedload(Deal.author))
    )

    if q:
        query = query.filter(
            Deal.title.ilike(f"%{q}%") |
            Deal.description.ilike(f"%{q}%")
        )

    if min_price is not None:
        query = query.filter(Deal.price_current >= min_price)

    if max_price is not None:
        query = query.filter(Deal.price_current <= max_price)

    if featured is not None:
        query = query.filter(Deal.is_featured == featured)

    deals = query.offset(offset).limit(limit).all()

    return [
        {
            "id": deal.id,
            "title": deal.title,
            "image": deal.image,
            "priceCurrent": float(deal.price_current),
            "priceOld": float(deal.price_old) if deal.price_old else None,
            "discountPercent": deal.discount_percent,
            "heat": deal.heat,
            "category": deal.category,
            "postedAt": deal.posted_at.isoformat(),
            "isFeatured": deal.is_featured,
            "author": {
                "username": deal.author.username,
                "avatar": deal.author.avatar,
            },
        }
        for deal in deals
    ]

@router.post("/{deal_id}/favorite")
def toggle_favorite_deal(deal_id: int,db: Session = Depends(get_db),current_user: User = Depends(get_current_user),):
    deal = db.query(Deal).filter(Deal.id == deal_id).first()
    if not deal:
        raise HTTPException(
            status_code=404,
            detail="Deal not found"
        )

    favorite = db.query(Favorite).filter(
        Favorite.user_id == current_user.id,
        Favorite.deal_id == deal_id,
    ).first()

    if favorite:
        db.delete(favorite)
        db.commit()
        return {
            "favorite": False,
            "message": "Removed from favorites"
        }

    new_favorite = Favorite(user_id=current_user.id,deal_id=deal_id,)

    db.add(new_favorite)
    db.commit()

    return {
        "favorite": True,
        "message": "Added to favorites"
    }

@router.get("/")
def get_deals(db: Session = Depends(get_db)):
    deals = (
        db.query(Deal)
        .options(joinedload(Deal.author))
        .order_by(Deal.posted_at.desc())
        .all()
    )

    return [
        {
            "id": deal.id,
            "title": deal.title,
            "image": deal.image,
            "priceCurrent": float(deal.price_current),
            "priceOld": float(deal.price_old) if deal.price_old else None,
            "discountPercent": deal.discount_percent,
            "heat": deal.heat,
            "category": deal.category,
            "postedAt": deal.posted_at.isoformat(),
            "isFeatured": deal.is_featured,
            "author": {
                "username": deal.author.username,
                "avatar": deal.author.avatar,
            },
        }
        for deal in deals
    ]

@router.get("/{deal_id}")
def get_deal_detail(deal_id: int,comments: str = Query("newest", enum=["newest", "top"]),db: Session = Depends(get_db),):
    deal = (
        db.query(Deal)
        .options(
            joinedload(Deal.images),
            joinedload(Deal.author),
            joinedload(Deal.comments).joinedload(Comment.user),
            joinedload(Deal.comments).joinedload(Comment.replies).joinedload(Comment.user),
        )
        .filter(Deal.id == deal_id)
        .first()
    )

    if not deal:
        raise HTTPException(status_code=404)

    root_comments = [c for c in deal.comments if c.parent_id is None]

    if comments == "top":
        root_comments.sort(key=lambda c: c.likes_count, reverse=True)
    else:
        root_comments.sort(key=lambda c: c.created_at, reverse=True)

    return {
        "id": deal.id,
        "title": deal.title,
        "description": deal.description,
        "category": deal.category,
        "product_url": deal.product_url,
        "priceCurrent": float(deal.price_current),
        "author": {
            "username": deal.author.username,
            "avatar": deal.author.avatar,
        },
        "previewImages": [
            img.image_path for img in sorted(deal.images, key=lambda x: x.position)
        ],
        "highlights": deal.highlights,
        "overview": deal.overview,
        "stats": {
            "likes": len(deal.favorites),
            "comments": len(root_comments),
        },
        "comments": [serialize_comment(c) for c in root_comments],
    }

def serialize_comment(comment: Comment):
    return {
        "id": comment.id,
        "content": comment.content,
        "likes": comment.likes_count,
        "createdAt": comment.created_at.isoformat(),
        "author": {
            "id": comment.user.id,
            "username": comment.user.username,
            "avatar": comment.user.avatar,
        },
        "replies": [
            serialize_comment(reply)
            for reply in sorted(
                comment.replies or [],
                key=lambda r: r.created_at
            )
        ],
    }

@router.post("/", status_code=201)
def create_deal(
    title: str = Form(...),
    description: str = Form(...),
    category: str = Form(...),
    product_url: str = Form(...),

    priceCurrent: float = Form(...),
    priceOld: float | None = Form(None),

    highlights: str = Form(""),
    overview: str = Form(""),

    image: UploadFile = File(...),
    previewImages: list[UploadFile] = File([]),

    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    main_image_name = f"{uuid.uuid4()}_{image.filename}"
    main_image_path = UPLOAD_DIR / main_image_name

    with main_image_path.open("wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    deal = Deal(
        title=title,
        description=description,
        category=category,
        product_url=product_url,
        price_current=priceCurrent,
        price_old=priceOld,
        discount_percent=(
            round((priceOld - priceCurrent) / priceOld * 100)
            if priceOld else None
        ),
        image=f"/uploads/{main_image_name}",
        highlights=highlights,
        overview=overview,
        author_id=current_user.id,
    )

    db.add(deal)
    db.commit()
    db.refresh(deal)

    for idx, img in enumerate(previewImages):
        preview_name = f"{uuid.uuid4()}_{img.filename}"
        preview_path = UPLOAD_DIR / preview_name

        with preview_path.open("wb") as buffer:
            shutil.copyfileobj(img.file, buffer)

        db.add(
            DealImage(
                deal_id=deal.id,
                image_path=f"/uploads/{preview_name}",
                position=idx,
            )
        )

    db.commit()

    return {
        "id": deal.id,
        "title": deal.title,
        "message": "Deal creado correctamente",
    }

@router.put("/{deal_id}")
def update_deal(
    deal_id: int,

    # ===== DATOS =====
    title: str | None = Form(None),
    description: str | None = Form(None),
    category: str | None = Form(None),
    product_url: str | None = Form(None),

    priceCurrent: float | None = Form(None),
    priceOld: float | None = Form(None),

    highlights: str | None = Form(None),
    overview: str | None = Form(None),

    # ===== IMÁGENES =====
    image: UploadFile | None = File(None),
    previewImages: list[UploadFile] = File([]),

    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    deal = db.query(Deal).filter(Deal.id == deal_id).first()

    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")
    # ===== ACTUALIZAR CAMPOS SOLO SI VIENEN =====
    if title is not None:
        deal.title = title

    if description is not None:
        deal.description = description

    if category is not None:
        deal.category = category

    if product_url is not None:
        deal.product_url = product_url

    if priceCurrent is not None:
        deal.price_current = priceCurrent

    if priceOld is not None:
        deal.price_old = priceOld
        deal.discount_percent = round(
            ((priceOld - deal.price_current) / priceOld) * 100
        )
    elif priceCurrent is not None:
        deal.discount_percent = None

    if highlights is not None:
        deal.highlights = highlights

    if overview is not None:
        deal.overview = overview

    # ===== IMAGEN PRINCIPAL =====
    if image:
        filename = f"{uuid.uuid4()}_{image.filename}"
        path = UPLOAD_DIR / filename
        with path.open("wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        deal.image = f"/uploads/{filename}"

    # ===== IMÁGENES EXTRA =====
    if previewImages:
        db.query(DealImage).filter(DealImage.deal_id == deal.id).delete()

        for idx, img in enumerate(previewImages):
            filename = f"{uuid.uuid4()}_{img.filename}"
            path = UPLOAD_DIR / filename
            with path.open("wb") as buffer:
                shutil.copyfileobj(img.file, buffer)

            db.add(
                DealImage(
                    deal_id=deal.id,
                    image_path=f"/uploads/{filename}",
                    position=idx,
                )
            )

    db.commit()
    db.refresh(deal)

    return {
        "message": "Deal actualizado correctamente",
        "id": deal.id,
    }

@router.delete("/{deal_id}")
def delete_deal(
    deal_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin),
):
    deal = db.query(Deal).filter(Deal.id == deal_id).first()

    if not deal:
        raise HTTPException(status_code=404, detail="Deal not found")
    db.delete(deal)
    db.commit()
    return {"ok": True}

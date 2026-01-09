from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File,
)
from sqlalchemy.orm import Session
import uuid
import os

from app.database import get_db
from app.auth.dependencies import get_current_user
from app.models.user import User
from app.models.deal import Deal
from app.models.favorite import Favorite
from app.models.follower import Follower
from app.schemas.updateUser import UserUpdate

router = APIRouter(prefix="/users", tags=["Users"])

UPLOAD_DIR = "uploads/avatars"
os.makedirs(UPLOAD_DIR, exist_ok=True)

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.auth.dependencies import get_current_user
from app.models.user import User
from app.models.follower import Follower

router = APIRouter(prefix="/users", tags=["Users"])


@router.post("/{username}/follow")
def toggle_follow_user(username: str,db: Session = Depends(get_db),current_user: User = Depends(get_current_user),):
    if current_user.username == username:
        raise HTTPException(
            status_code=400,
            detail="You cannot follow yourself"
        )

    target_user = db.query(User).filter(
        User.username == username
    ).first()

    if not target_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    follow = db.query(Follower).filter(
        Follower.follower_id == current_user.id,
        Follower.following_id == target_user.id,
    ).first()

    if follow:
        db.delete(follow)
        db.commit()
        return {
            "following": False,
            "message": f"You unfollowed {username}"
        }

    new_follow = Follower(
        follower_id=current_user.id,
        following_id=target_user.id,
    )

    db.add(new_follow)
    db.commit()

    return {
        "following": True,
        "message": f"You are now following {username}"
    }


@router.get("/userDetail")
def read_current_user(
    current_user: User = Depends(get_current_user),
):
    return {
        "id": current_user.id,
        "username": current_user.username,
        "email": current_user.email,
        "avatar": current_user.avatar,
        "bio": current_user.bio,
    }


@router.patch("/profile")
def update_profile(data: UserUpdate,db: Session = Depends(get_db),current_user: User = Depends(get_current_user),):
    if data.username:
        exists = db.query(User).filter(
            User.username == data.username,
            User.id != current_user.id
        ).first()
        if exists:
            raise HTTPException(
                status_code=400,
                detail="Username already exists"
            )
        current_user.username = data.username

    if data.email:
        current_user.email = data.email

    if data.bio is not None:
        current_user.bio = data.bio

    db.commit()
    db.refresh(current_user)

    return {
        "message": "Profile updated",
        "user": {
            "id": current_user.id,
            "username": current_user.username,
            "email": current_user.email,
            "avatar": current_user.avatar,
            "bio": current_user.bio,
        },
    }


@router.post("/profile/avatar")
def upload_avatar(file: UploadFile = File(...),db: Session = Depends(get_db),current_user: User = Depends(get_current_user),):
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Invalid file type"
        )

    if current_user.avatar:
        old_path = current_user.avatar.lstrip("/")
        if os.path.exists(old_path):
            os.remove(old_path)

    ext = file.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)

    with open(filepath, "wb") as buffer:
        buffer.write(file.file.read())

    current_user.avatar = f"/uploads/avatars/{filename}"
    db.commit()

    return {
        "message": "Avatar updated",
        "avatar": current_user.avatar,
    }

@router.get("/")
def get_users(db: Session = Depends(get_db)):
    users = db.query(User).all()
    return [
        {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "avatar": user.avatar,
            "bio": user.bio,
            "created_at": user.created_at,
        }
        for user in users
    ]


@router.get("/{username}")
def get_user_profile(username: str, db: Session = Depends(get_db),):
    user = db.query(User).filter(
        User.username == username
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    followers = db.query(Follower).filter(
        Follower.following_id == user.id
    ).count()

    following = db.query(Follower).filter(
        Follower.follower_id == user.id
    ).count()

    favorites = db.query(Favorite).filter(
        Favorite.user_id == user.id
    ).count()

    deals = db.query(Deal).filter(
        Deal.author_id == user.id
    ).all()

    return {
        "id": user.id,
        "username": user.username,
        "avatar": user.avatar,
        "bio": user.bio,
        "stats": {
            "followers": followers,
            "following": following,
            "favorites": favorites,
        },
        "deals": deals,
    }

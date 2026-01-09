from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth.dependencies import get_current_user
from app.models.comment import Comment
from app.models.user import User
from app.schemas.comment import CommentCreate
from app.models import CommentLike

router = APIRouter(prefix="/comments", tags=["Comments"])


@router.post("/{comment_id}/like")
def toggle_comment_like(
    comment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")

    like = db.query(CommentLike).filter(
        CommentLike.user_id == current_user.id,
        CommentLike.comment_id == comment_id
    ).first()

    if like:
        db.delete(like)
        comment.likes_count -= 1
        db.commit()

        return {
            "liked": False,
            "likes": comment.likes_count
        }

    new_like = CommentLike(user_id=current_user.id,comment_id=comment_id)
    db.add(new_like)
    comment.likes_count += 1
    db.commit()

    return {
        "liked": True,
        "likes": comment.likes_count
    }

@router.post("/", status_code=status.HTTP_201_CREATED)
def create_comment(
    data: CommentCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    comment = Comment(
        content=data.content,
        deal_id=data.deal_id,
        user_id=user.id,
        parent_id=data.parent_id,
    )

    db.add(comment)
    db.commit()
    db.refresh(comment)

    return {
        "id": comment.id,
        "content": comment.content,
        "createdAt": comment.created_at,
        "likes": comment.likes_count,
        "parent_id": comment.parent_id,
        "author": {
            "id": user.id,
            "username": user.username,
            "avatar": user.avatar,
        },
        "replies": [],
    }

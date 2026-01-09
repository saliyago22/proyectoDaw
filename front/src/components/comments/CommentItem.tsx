import { Box, Typography, Avatar, Button, TextField } from "@mui/material";
import ReplyOutlinedIcon from "@mui/icons-material/ReplyOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { resolveImage } from "../../utilities/utilities";
import { useState } from "react";
import { CommentsService } from "../../services/commentsService";
import type { Comment } from "../../types/comment";

interface Props {
  comment: Comment;
  dealId: number;
  onReplyCreated: (reply: Comment) => void;
}

export default function CommentItem({
  comment,
  dealId,
  onReplyCreated,
}: Props) {
  const [likes, setLikes] = useState(comment.likes);
  const [isLiked, setIsLiked] = useState(comment.likes ?? false);
  const [loadingLike, setLoadingLike] = useState(false);

  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [loadingReply, setLoadingReply] = useState(false);

  const handleLike = async () => {
    if (loadingLike) return;

    try {
      setLoadingLike(true);
      const res = await CommentsService.toggleLike(comment.id);
      setLikes(res.likes);
      setIsLiked(res.liked);
    } finally {
      setLoadingLike(false);
    }
  };

  const handleReply = async () => {
    if (!replyText.trim() || loadingReply) return;

    try {
      setLoadingReply(true);

      const reply = await CommentsService.createComment({
        content: replyText,
        deal_id: dealId,
        parent_id: comment.id,
      });

      onReplyCreated(reply);
      setReplyText("");
      setShowReply(false);
    } catch {
      alert("Error al responder");
    } finally {
      setLoadingReply(false);
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Box
        sx={{
          bgcolor: "#f9fafb",
          borderRadius: "18px",
          p: 3,
          border: "1px solid #e5e7eb",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", gap: 2 }}>
          <Avatar src={resolveImage(comment.author.avatar)} />
          <Box>
            <Typography fontWeight={600}>
              {comment.author.username}
            </Typography>
            <Typography sx={{ color: "#374151" }}>
              {comment.content}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button onClick={() => setShowReply(v => !v)}>
            <ReplyOutlinedIcon fontSize="small" />
          </Button>

          <Button onClick={handleLike} disabled={loadingLike}>
            {isLiked ? <FavoriteIcon /> : <FavoriteBorderOutlinedIcon />}
            {likes}
          </Button>
        </Box>
      </Box>

      {showReply && (
        <Box sx={{ mt: 2, ml: 6 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Write a reply…"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <Button
            onClick={handleReply}
            disabled={loadingReply}
            sx={{ mt: 1 }}
          >
            Reply
          </Button>
        </Box>
      )}

      {comment.replies?.map((reply) => (
        <Box key={reply.id} sx={{ ml: 6, mt: 2 }}>
          <CommentItem
            comment={reply}
            dealId={dealId}
            onReplyCreated={onReplyCreated}
          />
        </Box>
      ))}
    </Box>
  );
}

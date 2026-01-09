import { Box, Typography, Button } from "@mui/material";
import CommentItem from "./CommentItem";
import CommentInput from "./CommentInput";
import { CommentsService } from "../../services/commentsService";
import type { Comment } from "../../types/comment";
import { useState } from "react";

interface Props {
  comments: Comment[];
  setComments: React.Dispatch<React.SetStateAction<Comment[]>>;
  dealId: number;
  sort: "newest" | "top";
  onChangeSort: (value: "newest" | "top") => void;
}

export default function CommentsSection({ comments, setComments, dealId, sort, onChangeSort, }: Props) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!text.trim()) return;
    try {
      setLoading(true);
      const newComment = await CommentsService.createComment({
        content: text,
        deal_id: dealId,
      });
      setComments((prev) => [newComment, ...prev]);
      setText("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ bgcolor: "#fff", p: 5, borderRadius: "26px", mb: 6 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
        <Typography fontSize={24} fontWeight={700}>
          Comments
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button variant={sort === "newest" ? "contained" : "outlined"} onClick={() => onChangeSort("newest")} >
            Newest
          </Button>
          <Button variant={sort === "top" ? "contained" : "outlined"} onClick={() => onChangeSort("top")} >
            Top comments
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            dealId={dealId}
            onReplyCreated={(reply) => {
              setComments((prev) =>
                prev.map((c) =>
                  c.id === reply.parent_id
                    ? { ...c, replies: [...(c.replies ?? []), reply] }
                    : c
                )
              );
            }}
          />
        ))}

      </Box>
      <Box sx={{ mt: 4 }}>
        <CommentInput value={text} onChange={setText} />
        <Box sx={{ mt: 1.5, display: "flex", justifyContent: "flex-end" }}>
          <Button variant="contained" disabled={!text.trim() || loading} onClick={handleSubmit} >
            {loading ? "Sending..." : "Submit"}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

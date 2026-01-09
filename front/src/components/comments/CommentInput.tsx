import { Box } from "@mui/material";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function CommentInput({ value, onChange }: Props) {
  return (
    <Box
      sx={{
        bgcolor: "#f9fafb",
        p: 3,
        borderRadius: "18px",
        border: "1px solid #e5e7eb",
      }}
    >
      <textarea
        placeholder="Leave a comment, be nice."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          height: 90,
          border: "none",
          outline: "none",
          resize: "none",
          background: "transparent",
          fontSize: 15,
          fontFamily: "inherit",
        }}
      />
    </Box>
  );
}

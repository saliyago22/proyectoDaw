export interface Comment {
  id: number;
  content: string;
  createdAt: string;
  likes: number;
  parent_id: number | null;
  author: {
    id: number;
    username: string;
    avatar: string;
  };

  replies: Comment[];
}

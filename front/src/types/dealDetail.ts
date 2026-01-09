import type { Comment } from "./comment";

export interface DealDetail {
  id: number;
  title: string;
  description: string;
  category: string;
  product_url: string;

  priceCurrent: number;
  priceOld?: number | null;
  discountPercent?: number;

  heat: number;
  postedAt: string;
  isFeatured: boolean;

  author: {
    username: string;
    avatar: string;
  };

  previewImages: string[];
  highlights: string[] | string;
  overview: string[] | string;

  stats: {
    likes: number;
    comments: number;
  };

  comments: Comment[];
}

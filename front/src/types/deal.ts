export interface Deal {
  id: number;
  title: string;
  image: string;
  priceCurrent: number;
  priceOld?: number;
  discountPercent?: number;
  heat: number;
  category: string;
  postedAt: string;
  isFeatured: boolean;
  author: {
    username: string;
    avatar: string;
  };
}

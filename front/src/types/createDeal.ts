export interface CreateDeal {
  title: string;
  description: string;
  category: string;
  product_url: string;

  priceCurrent: number;
  priceOld?: number | null;

  image?: string;
  highlights?: string;
  overview?: string;

  previewImages?: string[];
}

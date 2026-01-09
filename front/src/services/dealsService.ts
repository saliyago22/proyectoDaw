import { api } from "./api";

export const DealsService = {
  getAll() {
    return api.get("/deals").then(res => res.data);
  },

  getById(dealId: number, commentsSort: "newest" | "top" = "newest") {
    return api
      .get(`/deals/${dealId}?comments=${commentsSort}`)
      .then(res => res.data);
  },
  create(formData: FormData, token: string) {
    return api.post("/deals/", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  search(params: {
    q?: string;
    min_price?: number;
    max_price?: number;
    featured?: boolean;
  }) {
    return api.get("/deals/search", { params })
      .then(res => res.data);
  },
  toggleFavorite(dealId: number) {
    return api
      .post(`/deals/${dealId}/favorite`)
      .then(res => res.data);
  },
  delete(id: number) {
    return api.delete(`/deals/${id}`).then(res => res.data);
  }
};

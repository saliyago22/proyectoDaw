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
};

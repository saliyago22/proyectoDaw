import { api } from "./api";

export const CommentsService = {
    createComment(data: {
        content: string;
        deal_id: number;
        parent_id?: number | null;
    }) {
        const token = localStorage.getItem("access_token");

        if (!token) {
            return Promise.reject("Not authenticated");
        }

        return api.post("/comments", data, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }).then(res => res.data);
    },

    getByDeal(dealId: number) {
        return api
            .get(`/comments?deal_id=${dealId}`)
            .then(res => res.data);
    },
    toggleLike(commentId: number) {
        return api
            .post(`/comments/${commentId}/like`)
            .then(res => res.data);
    }

};

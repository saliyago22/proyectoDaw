import { api } from "./api";

export const UsersService = {
  getAll() {
    return api.get("/users").then(res => res.data);
  },

  getProfile(username: string) {
    return api.get(`/users/${username}`).then(res => res.data);
  },

  getCurrentUser() {
    const token = localStorage.getItem("access_token");

    if (!token) {
      return Promise.reject("No token");
    }

    return api
      .get("/users/userDetail", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(res => res.data);
  },
  updateProfile(data: {
    username?: string;
    email?: string;
    bio?: string;
  }) {
    return api.patch("/users/profile", data).then(res => res.data);
  },

  uploadAvatar(file: File) {
    const formData = new FormData();
    formData.append("file", file);

    return api.post("/users/profile/avatar", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }).then(res => res.data);
  },
  toggleFollow(username: string) {
    return api
      .post(`/users/${username}/follow`)
      .then(res => res.data);
  },
};

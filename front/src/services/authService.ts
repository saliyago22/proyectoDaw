import { api } from "./api";

export const AuthService = {
  login(username: string, password: string) {
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);

    return api
      .post("/auth/login", formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      })
      .then(res => res.data);
  },

  register(data: {
    username: string;
    email: string;
    password: string;
  }) {
    return api.post("/auth/register", data).then(res => res.data);
  },
};

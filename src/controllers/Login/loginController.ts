import { api } from "../../api/axios";

export interface LoginProps {
  username: string;
  password: string;
}

class LoginController {
  async login({ username, password }: LoginProps) {
    const response = await api.post("/token/", {
      username,
      password
    });

    return response.data;
  }
}

export const loginController = new LoginController();
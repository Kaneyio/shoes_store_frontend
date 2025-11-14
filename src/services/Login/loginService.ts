import { loginController, type LoginProps } from "../../controllers/Login/loginController";
import { axiosError } from "../../utils/axiosError";

export async function callLogin({ username, password }: LoginProps) {
  try {
    const response = await loginController.login({ username, password });
    localStorage.setItem("token", response.access);
    window.location.href = "/shoes";
    return response as string;
  } catch (err: unknown) {
    return axiosError("Erro ao fazer login", err);
  }
}
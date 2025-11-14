import type { AxiosError } from "axios";
import { alertRef } from "../contexts/alertContext";

export function axiosError(message: string, err: unknown) {
  const error = err as AxiosError<{ message: string }>;
    alertRef.setAlert({ 
      message: error.response?.data.message || message,
      type: "error" 
    });
    return null;
}
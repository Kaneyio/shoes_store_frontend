import { api } from "../../api/axios";

export function callLogout() {
  localStorage.removeItem("token");
  delete api.defaults.headers.common["Authorization"];
}
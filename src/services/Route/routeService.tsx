import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

export function PrivateRoute({children}: {children: ReactNode}) {
  const authenticated = Boolean(localStorage.getItem('token'));
  if (authenticated) {
    return children;
  } else {
    return <Navigate to="/login" />;
  }
}
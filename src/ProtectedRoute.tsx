import { Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import type { ReactNode } from "react";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isRegistered } = useAuth();

  if (!isRegistered) {
    return <Navigate to="/register" replace />;
  }

  return children;
};

export default ProtectedRoute;
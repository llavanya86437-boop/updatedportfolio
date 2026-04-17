import { Navigate } from "react-router-dom";
import { isAdminLoggedIn } from "@/lib/authUtils";

interface ProtectedRouteProps {
  element: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ element }) => {
  if (!isAdminLoggedIn()) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{element}</>;
};

import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../store/authStore";

function PrivateRoute() {
  const token = useAuthStore((state) => state.token);
  if (!token) return <Navigate to="/sign-in" replace />;
  return <Outlet />;
}

export default PrivateRoute;

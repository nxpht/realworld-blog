import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "../store/authStore";

function PrivateRoute() {
  const location = useLocation();
  const token = useAuthStore((state) => state.token);
  if (!token) return <Navigate to="/sign-in" replace state={{ from: location }} />;
  return <Outlet />;
}

export default PrivateRoute;

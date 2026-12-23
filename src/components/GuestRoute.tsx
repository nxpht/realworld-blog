import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "../store/authStore";

function GuestRoute() {
  const location = useLocation();
  const token = useAuthStore((state) => state.token);
  if (token) return <Navigate to={location.state?.from?.pathname ?? "/articles"} replace />;
  return <Outlet />;
}

export default GuestRoute;

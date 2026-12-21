import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../store/authStore";

function GuestRoute() {
  const token = useAuthStore((state) => state.token);
  if (token) return <Navigate to="/articles" replace />;
  return <Outlet />;
}

export default GuestRoute;

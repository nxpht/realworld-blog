import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../store/authStore";
import { getCurrentUser } from "../api/auth";

export function useCurrentUser() {
  const token = useAuthStore((state) => state.token);
  const { data, isLoading, error } = useQuery({
    queryKey: ["user"],
    queryFn: ({ signal }) => getCurrentUser(signal),
    enabled: Boolean(token),
  });
  return {
    user: data,
    loading: isLoading,
    error: error?.message,
  };
}

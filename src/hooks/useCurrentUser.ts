import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../store/authStore";
import { getCurrentUser } from "../api/auth";
import { userKeys } from "../api/queryKeys";

export function useCurrentUser() {
  const token = useAuthStore((state) => state.token);
  const { data, isLoading, error } = useQuery({
    queryKey: userKeys.current,
    queryFn: ({ signal }) => getCurrentUser(signal),
    enabled: Boolean(token),
  });
  return {
    user: data,
    loading: isLoading,
    error: error?.message,
  };
}

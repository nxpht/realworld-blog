import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../api/auth";
import { useAuthStore } from "../store/authStore";
export function useUpdateUser() {
  const setToken = useAuthStore((state) => state.setToken);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateUser,
    onSuccess: (user) => {
      setToken(user.token);
      queryClient.setQueryData(["user"], user);
    },
  });
}

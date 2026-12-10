import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/authStore";

import { login } from "../api/auth";

export function useLogin() {
  const setToken = useAuthStore((state) => state.setToken);
  return useMutation({
    mutationFn: login,
    onSuccess: (user) => setToken(user.token),
  });
}

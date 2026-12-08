import { register as registerUser } from "../api/auth";
import type { User } from "../api/types";
import { useAuthStore } from "../store/authStore";
import { useMutation } from "@tanstack/react-query";
export function useRegister() {
  const setToken = useAuthStore((state) => state.setToken);

  return useMutation({
    mutationFn: registerUser,
    onSuccess: (user: User) => {
      setToken(user.token);
    },
  });
}

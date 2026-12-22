import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../api/auth";
import { useAuthStore } from "../store/authStore";
import { userKeys } from "../api/queryKeys";
import { useNavigate } from "react-router";
export function useUpdateUser() {
  const setToken = useAuthStore((state) => state.setToken);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: updateUser,
    onSuccess: (user) => {
      setToken(user.token);
      queryClient.setQueryData(userKeys.current, user);
      navigate("/articles");
    },
  });
}

import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "../api/client";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      //   staleTime: 60_000,
      retry: (failCount, error): boolean =>
        error instanceof ApiError && error.status < 500 ? false : failCount < 1,
    },
  },
});

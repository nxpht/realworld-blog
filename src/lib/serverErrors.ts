import { ApiError } from "../api/client";

type UserFormError = {
  field: "username" | "email" | "root";
  message: string;
};

export function getUserFormError(error: Error): UserFormError {
  const serverMessage = error instanceof ApiError ? error.errors?.body?.[0] : undefined;
  if (serverMessage?.includes("users.username")) {
    return { field: "username", message: "Username is already taken" };
  }
  if (serverMessage?.includes("users.email")) {
    return { field: "email", message: "Email is already taken" };
  }
  return { field: "root", message: error.message };
}

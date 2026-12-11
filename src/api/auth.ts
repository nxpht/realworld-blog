import { request } from "./client";
import { type User, type UserResponse } from "./types";
export type RegisterData = {
  email: string;
  username: string;
  password: string;
};
export type LoginData = {
  email: string;
  password: string;
};
export type UpdateUserData = {
  username: string;
  email: string;
  bio: string | null;
  image: string | null;
  password?: string;
};

export async function register(data: RegisterData): Promise<User> {
  const res = await request<UserResponse>("/users", { method: "POST", body: { user: data } });
  return res.user;
}

export async function login(data: LoginData): Promise<User> {
  const res = await request<UserResponse>("/users/login", {
    method: "POST",
    body: { user: data },
  });
  return res.user;
}
export async function getCurrentUser(signal?: AbortSignal): Promise<User> {
  const res = await request<UserResponse>("/user", { signal });
  return res.user;
}

export async function updateUser(data: UpdateUserData): Promise<User> {
  const res = await request<UserResponse>("/user", { method: "PUT", body: { user: data } });
  return res.user;
}

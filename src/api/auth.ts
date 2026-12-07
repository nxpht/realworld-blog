import { request } from "./client";
import { type User, type UserResponse } from "./types";
export type RegisterData = {
  email: string;
  username: string;
  password: string;
};

export async function register(data: RegisterData): Promise<User> {
  const res = await request<UserResponse>("/users", { method: "POST", body: { user: data } });
  return res.user;
}

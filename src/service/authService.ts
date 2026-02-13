import api from "../api";
import type { User } from "../types/User";

export const login = async (
  username: string,
  password: string
): Promise<Omit<User, "password">> => {
  const res = await api.get<User[]>("/users");

  const user = res.data.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const { password: _, ...safeUser } = user;
  return safeUser;
};

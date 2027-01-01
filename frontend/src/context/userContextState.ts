import { createContext, useContext } from "react";

export type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
  playlist: string[];
};

type AuthResponse = {
  user: User;
  token: string;
};

export type UserContextValue = {
  user: User | null;
  token: string | null;
  isAuth: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

export const storageKey = "musically-token";
export const userApi = {
  baseURL: `${import.meta.env.VITE_USER_SERVICE_URL ?? "http://localhost:5000"}/api/v1`,
};
export const UserContext = createContext<UserContextValue | null>(null);

export function useUserData() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUserData must be used inside UserProvider");
  return context;
}

export type { AuthResponse };

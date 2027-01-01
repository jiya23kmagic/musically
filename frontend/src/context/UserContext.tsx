import axios from "axios";
import { useEffect, useState, type ReactNode } from "react";
import { AuthResponse, storageKey, UserContext, userApi } from "./userContextState";
import type { User } from "./userContextState";

const api = axios.create(userApi);

export function UserProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(storageKey));
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(storageKey)));

  useEffect(() => {
    if (!token) return;

    api.get<User>("/user/me", { headers: { token } })
      .then(({ data }) => setUser(data))
      .catch(() => {
        localStorage.removeItem(storageKey);
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const login = async (email: string, password: string) => {
    const { data } = await api.post<AuthResponse>("/user/login", { email, password });
    localStorage.setItem(storageKey, data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const register = async (name: string, email: string, password: string) => {
    const { data } = await api.post<AuthResponse>("/user/register", { name, email, password });
    localStorage.setItem(storageKey, data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem(storageKey);
    setToken(null);
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, token, isAuth: Boolean(user), loading, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
}

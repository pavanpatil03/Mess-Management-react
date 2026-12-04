import { useMemo, useState } from "react";
import { login as loginUser, logout as logoutUser, readSession, register } from "../services/mock/authMock.js";
import { AuthContext } from "./auth-store.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession());

  const value = useMemo(
    () => ({
      user,
      async login(username, password) {
        const session = loginUser(username, password);
        setUser(session);
        return session;
      },
      logout() {
        logoutUser(user);
        setUser(null);
      },
      register,
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

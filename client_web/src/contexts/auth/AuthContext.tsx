"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import {logout} from "../../services/auth/logout";

interface User {
  id: number;
  username: string;
  role: "OPERATOR" | "ADMIN";
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  logoutUser: ()=> Promise<{ success: boolean; message?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthContextProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser: User | null;
}) {
  const [user, setUser] = useState<User | null>(initialUser);

  const logoutUser = async()=> await logout(setUser)

  return (
    <AuthContext.Provider value={{ user, setUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthContextProvider");
  }

  return context;
}

"use client";

import { useAuth } from "@/contexts/auth/AuthContext";

import LoginView from "./LoginView";
import OperatorView from "./OperatorView";
import AdminView from "./AdminView";

export default function AuthView() {
  const { user } = useAuth();

  if (!user) {
    return <LoginView />;
  }

  switch (user.role) {
    case "OPERATOR":
      return <OperatorView />;

    case "ADMIN":
      return <AdminView />;

    default:
      return <LoginView />;
  }
}

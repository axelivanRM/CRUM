"use client";

import { useAuth } from "@/contexts/auth/AuthContext";

import LoginScreen from "./LoginScreen";
import OperatorScreen from "./OperatorScreen";
import AdminView from "./AdminView";

export default function AuthView() {
  const { user } = useAuth();

  if (!user) {
    return <LoginScreen />;
  }

  switch (user.role) {
    case "OPERATOR":
      return <OperatorScreen />;

    case "ADMIN":
      return <AdminView />;

    default:
      return <LoginScreen />;
  }
}

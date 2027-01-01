"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type AdminSection =
  | "general"
  | "users"
  | "emergencies"
  | "assignments"
  | "hospitals"
  | "params";


interface AdminContextType {
  activeSection: AdminSection;
  setActiveSection: (s: AdminSection) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminContextProviderProps {
  children: ReactNode;
}

export function AdminContextProvider({ children }: AdminContextProviderProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>("general");

  return (
    <AdminContext.Provider
      value={{ activeSection, setActiveSection }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdminContext(): AdminContextType {
  const context = useContext(AdminContext);

  if (!context) {
    throw new Error(
      "useAdminContext debe utilizarse dentro de AdminContextProvider",
    );
  }

  return context;
}

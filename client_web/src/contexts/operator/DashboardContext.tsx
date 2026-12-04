"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// Tipos
interface DashboardContextType {
  activeView: string | null;
  openView: (id: string) => void;
  closeView: () => void;
  isActive: (id: string) => boolean;
}

// Crear Context
const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined,
);

// Provider
interface DashboardContextProviderProps {
  children: ReactNode;
}

export function DashboardContextProvider({ children }: DashboardContextProviderProps) {
  const [activeView, setActiveView] = useState<string | null>(null);

  const openView = (id: string): void => {
    setActiveView(id);
  };

  const closeView = (): void => {
    setActiveView(null);
  };

  const isActive = (id: string): boolean => {
    return activeView === id;
  };

  return (
    <DashboardContext.Provider
      value={{
        activeView,
        openView,
        closeView,
        isActive,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

// Custom Hook
export function useDashboardContext(): DashboardContextType {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboardContext debe utilizarse dentro de DashboardContextProvider",
    );
  }

  return context;
}

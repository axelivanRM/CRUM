"use client";

import { useAuth } from "@/contexts/auth/AuthContext";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

// Tipos
interface DashboardContextType {
  activeView: string | null;
  openView: (id: string) => void;
  closeView: () => void;
  isActive: (id: string) => boolean;
  operator: any | null;
  emergencies: any[];
  hospitals: any[];
}

// Crear Context
const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined,
);

// Provider
interface DashboardContextProviderProps {
  children: ReactNode;
}

export function DashboardContextProvider({
  children,
}: DashboardContextProviderProps) {
  const [activeView, setActiveView] = useState<string | null>(null);
  const [operator, setOperator] = useState<any>(null);
  const [emergencies, setEmergencies] = useState<any[]>([]);
  const [hospitals, setHospitals] = useState<any[]>([]);

  const { user } = useAuth();

  useEffect(() => {
    const fetchEmergencies = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/operators/data`,
          {
            method: "GET",
            credentials: "include",
          },
        );

        if (!response.ok) {
          console.error("Error al obtener las emergencias");
        }

        const { data } = await response.json();
        setEmergencies(data);
      } catch (error) {
        console.error("Error al obtener las emergencias:", error);
      }
    };

    const fetchHospitals = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/hospitals`,
          {
            method: "GET",
            credentials: "include",
          },
        );
        if (!response.ok) {
          console.error("Error al obtener los hospitales");
        }
        const data = await response.json();
        setHospitals(data);
      } catch (error) {
        console.error("Error al obtener los hospitales:", error);
      }
    };

    if (user) {
      setOperator(user);
      fetchEmergencies();
      fetchHospitals();
    }
  }, [user]);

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
        operator,
        emergencies,
        hospitals,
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

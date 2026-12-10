"use client";

import { useAuth } from "@/contexts/auth/AuthContext";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User, Emergencie, Hospital, Tracking, Message } from "@/types";
import {
  fetchEmergencies,
  fetchHospitals,
  newTracking as createTracking,
} from "./functions";

// Tipos
interface DashboardContextType {
  activeView: string | null;
  openView: (id: string) => void;
  closeView: () => void;
  isActive: (id: string) => boolean;
  operator: User | null;
  emergencies: Emergencie[];
  hospitals: Hospital[];
  newMessage: (message: Message) => void;
  newTracking: (assignmentId: number, tracking: Tracking) => void;
  getMessages: (assignmentId: number) => Message[];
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
  const [operator, setOperator] = useState<User | null>(null);
  const [emergencies, setEmergencies] = useState<Emergencie[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      setOperator(user);
      fetchEmergencies(setEmergencies);
      fetchHospitals(setHospitals);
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

  const newTracking = (assignmentId: number, tracking: Tracking): void => {
    createTracking(assignmentId, tracking, setEmergencies);
  };

  const newMessage = (message: Message): void => {
    emergencies
      .flatMap((emergency) => emergency.assignments)
      .find((assignment) => assignment.id === message.assignmentId)
      ?.messages.push(message);
  };

  const getMessages = (assignmentId: number): Message[] => {
    return (
      emergencies
        .flatMap((emergency) => emergency.assignments)
        .find((assignment) => assignment.id === assignmentId)?.messages ?? []
    );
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
        newTracking,
        getMessages,
        newMessage,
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

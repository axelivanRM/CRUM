"use client";

import { useAuth } from "@/contexts/auth/AuthContext";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  User,
  Emergencie,
  Hospital,
  Tracking,
  Message,
  Alternatives,
} from "@/types";
import {
  fetchEmergencies,
  fetchHospitals,
  newTracking as createTracking,
  getAlternativesForAssignment,
  removeAlternatives as removeAlternativesFromQueue,
} from "./functions";
import { socket } from "@/services/sockets/socket";

// Tipos
interface DashboardContextType {
  activeView: string | null;
  openView: (id: string) => void;
  closeView: () => void;
  isActive: (id: string) => boolean;
  operator: User | null;
  emergencies: Emergencie[];
  hospitals: Hospital[];
  alternativesQueue: Alternatives[];
  getAlternatives: (assignmentId: number) => Alternatives | null;
  removeAlternatives: (assignmentId: number) => void;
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
  const [alternativesQueue, setAlternativesQueue] = useState<Alternatives[]>(
    [],
  );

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

  const getAlternatives = (assignmentId: number) =>
    getAlternativesForAssignment(alternativesQueue, assignmentId);

  const removeAlternatives = (assignmentId: number) =>
    removeAlternativesFromQueue(setAlternativesQueue, assignmentId);

  const newMessage = (message: Message): void => {
    setEmergencies((prev) =>
      prev.map((emergency) => ({
        ...emergency,
        assignments: emergency.assignments.map((assignment) => {
          if (assignment.id === message.assignmentId) {
            return {
              ...assignment,
              messages: [...assignment.messages, message],
            };
          }

          return assignment;
        }),
      })),
    );
  };

  const updateMessage = (message: Message): void => {
    setEmergencies((prev) =>
      prev.map((emergency) => ({
        ...emergency,
        assignments: emergency.assignments.map((assignment) => {
          if (assignment.id === message.assignmentId) {
            return {
              ...assignment,
              messages: assignment.messages.map((msg) =>
                msg.id === message.id ? message : msg,
              ),
            };
          }
          return assignment;
        }),
      })),
    );
  };

  const getMessages = (assignmentId: number): Message[] => {
    return (
      emergencies
        .flatMap((emergency) => emergency.assignments)
        .find((assignment) => assignment.id === assignmentId)?.messages ?? []
    );
  };

  useEffect(() => {
    socket.on("message.update", (message, callback) => {
      updateMessage(message);
      callback({
        received: true,
        receivedAt: new Date().toISOString(),
      });
    });

    return () => {
      socket.off("message.update");
    };
  }, []);

  useEffect(() => {
    // Escuchamos cuando una ambulancia acepta la asignación
    socket.on("ambulance:assigned", (payload) => {
      console.log("🚑 Ambulancia asignada, actualizando UI:", payload);

      setEmergencies((prevEmergencies) =>
        prevEmergencies.map((emergency) => {
          // 1. Buscamos la emergencia correcta por su ID
          if (emergency.id === payload.emergencyId) {
            return {
              ...emergency,
              // 2. Actualizamos la lista de asignaciones de esa emergencia
              assignments: emergency.assignments.map((assignment) => {
                // 3. Buscamos la tarjeta de asignación exacta
                if (assignment.id === payload.assignmentId) {
                  return {
                    ...assignment,
                    status: payload.status, // Cambia a "EN_ROUTE"
                    ambulance: payload.ambulance, // Inyecta el objeto completo de la ambulancia
                  };
                }
                return assignment;
              }),
            };
          }
          return emergency;
        }),
      );
    });
    // Limpieza del evento al desmontar
    return () => {
      socket.off("ambulance:assigned");
    };
  }, []);

  useEffect(() => {
    // Escuchamos cuando el backend nos pide elegir una alternativa
    socket.on("notificationAlternatives", (payload) => {
      console.log("🔔 Pregunta de alternativas recibida:", payload);

      // 1. Guardamos las alternativas
      setAlternativesQueue((prev) => {
        const exists = prev.some(
          (a) => a.assignmentId === payload.assignmentId,
        );
        return exists ? prev : [...prev, payload];
      });

      // 2. Actualizamos el estado de la asignación usando el ID que nos manda el backend
      setEmergencies((prevEmergencies) =>
        prevEmergencies.map((emergency) => {
          return {
            ...emergency,
            assignments: emergency.assignments.map((assignment) => {
              // 👇 BUSCAMOS POR EL ID EXACTO EN LUGAR DEL TIPO
              if (assignment.id === payload.assignmentId) {
                console.log(
                  `✅ Tarjeta ${assignment.id} cambiada a PENDING_APPROVAL`,
                );
                return {
                  ...assignment,
                  status: "PENDING_APPROVAL",
                };
              }
              return assignment;
            }),
          };
        }),
      );
    });

    return () => {
      socket.off("notificationAlternatives");
    };
  }, []);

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
        alternativesQueue,
        getAlternatives,
        removeAlternatives,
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

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useEffect,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";
import { useAuth } from "@/contexts/auth/AuthContext";
import { socket } from "@/services/sockets/socket";
import {
  Emergencie,
  Tracking,
  Message,
  Alternatives,
  OperatorData,
} from "@/types";
import api from "@/services/api/api";
import {
  getAlternativesForAssignment,
  removeAlternatives as removeAlternativesFromQueue,
} from "@/contexts/operator/functions";

// Tipos
type Assignment = Emergencie["assignments"][number];

interface AmbulanceAssignedPayload {
  emergencyId: Emergencie["id"];
  assignmentId: Assignment["id"];
  status: Assignment["status"];
  ambulance: Assignment["ambulance"];
}

type Ack = (response: { received: boolean; receivedAt: string }) => void;

interface OperatorDataContextType {
  operatorData?: OperatorData;
  alternativesQueue: Alternatives[];
  getAlternatives: (assignmentId: number) => ReturnType<any>;
  removeAlternatives: (assignmentId: number) => void;
  newMessage: (message: Message) => void;
  newTracking: (assignmentId: number, tracking: Tracking) => void;
  getMessages: (assignmentId: number) => Message[];
}

// Utilidad: aplica un cambio a una sola asignación sin mutar el estado
function updateAssignment(
  emergencies: Emergencie[],
  assignmentId: number,
  update: (assignment: Assignment) => Assignment,
): Emergencie[] {
  return emergencies.map((emergency) => ({
    ...emergency,
    assignments: emergency.assignments.map((assignment) =>
      assignment.id === assignmentId ? update(assignment) : assignment,
    ),
  }));
}

const OperatorDataContext = createContext<OperatorDataContextType | undefined>(
  undefined,
);

// Provider
export function OperatorDataContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [operatorData, setOperatorData] = useState<OperatorData | undefined>(
    undefined,
  );
  const [alternativesQueue, setAlternativesQueue] = useState<Alternatives[]>(
    [],
  );

  const { user } = useAuth();

  // Valores derivados de data
  const emergencies = operatorData?.activeEmergencies ?? [];
  const hospitals = operatorData?.hospitals ?? [];

  // Actualiza solo data.activeEmergencies, con la misma firma que un setter de useState
  const setEmergencies: Dispatch<SetStateAction<Emergencie[]>> = useCallback(
    (action) => {
      setOperatorData((prev) => {
        if (!prev) return prev;

        const next =
          typeof action === "function"
            ? action(prev.activeEmergencies)
            : action;

        return { ...prev, activeEmergencies: next };
      });
    },
    [],
  );

  // Init operator data
  useEffect(() => {
    if (user) {
      api.getOperatorData().then((operatorData) => {
        setOperatorData(operatorData);
      });
    }
  }, [user]);

  // Eventos de socket
  useEffect(() => {
    const handleMessageUpdate = (message: Message, callback?: Ack) => {
      setEmergencies((prev) =>
        updateAssignment(prev, message.assignmentId, (assignment) => ({
          ...assignment,
          messages: assignment.messages.map((msg) =>
            msg.id === message.id ? message : msg,
          ),
        })),
      );
      callback?.({ received: true, receivedAt: new Date().toISOString() });
    };

    // Una ambulancia aceptó la asignación
    const handleAmbulanceAssigned = (payload: AmbulanceAssignedPayload) => {
      setEmergencies((prev) =>
        updateAssignment(prev, payload.assignmentId, (assignment) => ({
          ...assignment,
          status: payload.status,
          ambulance: payload.ambulance,
        })),
      );
    };

    // El backend pide elegir una alternativa
    const handleAlternatives = (payload: Alternatives) => {
      setAlternativesQueue((prev) =>
        prev.some((a) => a.assignmentId === payload.assignmentId)
          ? prev
          : [...prev, payload],
      );
      setEmergencies((prev) =>
        updateAssignment(prev, payload.assignmentId, (assignment) => ({
          ...assignment,
          status: "PENDING_APPROVAL",
        })),
      );
    };

    socket.on("message.update", handleMessageUpdate);
    socket.on("ambulance:assigned", handleAmbulanceAssigned);
    socket.on("notificationAlternatives", handleAlternatives);

    // Se quita solo el handler propio, no los de otros componentes
    return () => {
      socket.off("message.update", handleMessageUpdate);
      socket.off("ambulance:assigned", handleAmbulanceAssigned);
      socket.off("notificationAlternatives", handleAlternatives);
    };
  }, [setEmergencies]);

  // Acciones

  const getAlternatives = (assignmentId: number) =>
    getAlternativesForAssignment(alternativesQueue, assignmentId);

  const removeAlternatives = (assignmentId: number) =>
    removeAlternativesFromQueue(setAlternativesQueue, assignmentId);

  const newMessage = (message: Message): void => {
    setEmergencies((prev) =>
      updateAssignment(prev, message.assignmentId, (assignment) => ({
        ...assignment,
        messages: [...assignment.messages, message],
      })),
    );
  };

  const newTracking = (assignmentId: number, tracking: Tracking): void => {
    setEmergencies((prev) =>
      updateAssignment(prev, assignmentId, (assignment) => ({
        ...assignment,
        tracking: [...(assignment.tracking ?? []), tracking],
      })),
    );
  };

  const getMessages = (assignmentId: number): Message[] =>
    emergencies
      .flatMap((emergency) => emergency.assignments)
      .find((assignment) => assignment.id === assignmentId)?.messages ?? [];

  return (
    <OperatorDataContext.Provider
      value={{
        operatorData,
        alternativesQueue,
        getAlternatives,
        removeAlternatives,
        newMessage,
        newTracking,
        getMessages,
      }}
    >
      {children}
    </OperatorDataContext.Provider>
  );
}

// Custom Hook
export function useOperatorData(): OperatorDataContextType {
  const context = useContext(OperatorDataContext);

  if (!context) {
    throw new Error(
      "useOperatorData debe utilizarse dentro de OperatorDataProvider",
    );
  }

  return context;
}

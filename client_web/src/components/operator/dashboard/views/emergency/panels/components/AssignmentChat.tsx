"use client";

import { Assignment } from "@/types";
import Card from "@/components/ui/cards/Card";
import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import client from "@/services/api/client";
import Chat from "@/components/ui/chat/Chat";

interface AssignmentChatProps {
  assignment: Assignment;
}

export default function AssignmentChat({ assignment }: AssignmentChatProps) {
  const { operator, newMessage, getMessages } = useDashboardContext();
  const messages = getMessages(assignment.id);

  const handleSendMessage = async (content: string) => {
    const response = await client.post("/operator/message", {
      assignmentId: assignment.id,
      senderId: operator?.id,
      receiverId: assignment.ambulance?.id,
      content,
      sentAt: new Date().toISOString(),
    });

    if (!response.success) {
      throw new Error(response.message || "Error al enviar el mensaje");
    }

    newMessage(response.data);
  };

  if (!operator || !assignment.ambulance) {
    return null;
  }

  return (
    <Card>
      <Chat
        senderId={operator.id}
        receiverId={assignment.ambulance.id || 0}
        messages={messages}
        fastMessages={[
          {
            context: "EN_ROUTE",
            messages: ["Confirme su ubicación", "Tiempo estimado de llegada"],
          },
          {
            context: "ON_SCENE",
            messages: [
              "Informe de la situación",
              "¿Requiere traslado a hospital?",
            ],
          },
        ]}
        context={
          assignment.status as
            | "EN_ROUTE"
            | "ON_SCENE"
            | "HOSPITAL_REQUEST"
            | "ON_HOSPITAL"
        }
        onSendMessage={handleSendMessage}
      />
    </Card>
  );
}

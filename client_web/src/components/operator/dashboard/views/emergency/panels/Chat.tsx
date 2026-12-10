"use client";

import { useState, useEffect, useRef } from "react";
import { Message, Assignment } from "@/types";
import TextInput from "@/components/ui/inputs/TextInput";
import Button from "@/components/ui/buttons/Button";
import Card from "@/components/ui/cards/Card";
import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import client from "@/lib/api/client";

interface ChatProps {
  assignment: Assignment;
}

export default function Chat({ assignment }: ChatProps) {
  const { operator, newMessage, getMessages } = useDashboardContext();

  const textInputRef = useRef<HTMLTextAreaElement | null>(null);
  const messages = getMessages(assignment.id);
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = async (event: any) => {
    event.preventDefault();
    setIsLoading(true);

    const response = await client.post("/operator/message", {
      assignmentId: assignment.id,
      senderId: operator?.id,
      receiverId: assignment.ambulance?.id,
      content: content,
      sentAt: new Date().toISOString(),
    });

    if (response.success) {
      newMessage(response.data);
      textInputRef.current && (textInputRef.current.value = "");
      setContent("");
      setError(null);
    } else {
      setError(response.message || "Error al enviar el mensaje");
    }

    setIsLoading(false);
  };

  return (
    <Card>
      {messages.map((message: Message, index: number) => (
        <div key={index}>{message.content} ({message.status})</div>
      ))}
      <TextInput
        ref={textInputRef}
        onChange={(e) => setContent(e.target.value)}
      />
      <Button onClick={handleSendMessage}>Enviar</Button>
    </Card>
  );
}

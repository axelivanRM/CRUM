"use client";

import { useState, useEffect, useRef } from "react";
import { Message } from "@/types";
import { socket } from "@/lib/sockets/socket";
import TextInput from "@/components/ui/inputs/TextInput";
import Button from "@/components/ui/buttons/Button";
import Card from "@/components/ui/cards/Card";

interface ChatProps {
  assignment: any;
}

export default function Chat({ assignment }: ChatProps) {
  const textInputRef = useRef<HTMLTextAreaElement | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const handleMessageReceived = (data: any) => {
      setMessages((prevMessages) => [...prevMessages, data]);
    };

    socket.on("operator:message.receive", handleMessageReceived);

    return () => {
      socket.off("operator:message.receive", handleMessageReceived);
    };
  }, []);

  const handleSendMessage = (event: any) => {
    event.preventDefault();
    socket.emit("operator:message.send", {
      assignmentId: assignment.id,
      timestamp: new Date().getTime(),
      content: message,
    });
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        assignmentId: assignment.id,
        timestamp: new Date().getTime(),
        content: message,
      },
    ]);

    textInputRef.current && (textInputRef.current.value = "");
    setMessage("");
  };

  return (
    <Card>
      {messages.map((message, index) => (
        <div key={index}>
          <p>{message.assignmentId}:</p> {message.content}
        </div>
      ))}
      <TextInput
        ref={textInputRef}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button onClick={handleSendMessage}>Enviar</Button>
    </Card>
  );
}

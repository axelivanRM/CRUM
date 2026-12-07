"use client";

import { useState, useEffect } from "react";
import { Message } from "@/types";
import { socket } from "@/lib/sockets/socket";
import TextInput from "@/components/ui/inputs/TextInput";
import Button from "@/components/ui/buttons/Button";
import Card from "@/components/ui/cards/Card";

interface ChatProps {
  id: number;
}

export default function Chat({ id }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const handleMessageReceived = (data: any) => {
      console.log(data);
    };

    socket.on("server:message", handleMessageReceived);

    return () => {
      socket.off("server:message", handleMessageReceived);
    };
  }, []);

  const handleSendMessage = (event: any) => {
    event.preventDefault();
    console.log(message);
    console.log(socket);

    socket.emit("operator:message", {
      sender_id: id,
      timestamp: new Date().getTime(),
      content: message,
    });
  };

  return (
    <Card>
      <TextInput onChange={(e) => setMessage(e.target.value)} />
      <Button onClick={handleSendMessage}>Enviar</Button>
    </Card>
  );
}

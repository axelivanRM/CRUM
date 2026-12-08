"use client";

import { useState, useEffect } from "react";
import { Message } from "@/types";
import { socket } from "@/lib/sockets/socket";
import TextInput from "@/components/ui/inputs/TextInput";
import Button from "@/components/ui/buttons/Button";
import Card from "@/components/ui/cards/Card";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const handleMessageReceived = (data: any) => {
      console.log(data);
    };

    socket.on("operator:message.receive", handleMessageReceived);

    return () => {
      socket.off("operator:message.receive", handleMessageReceived);
    };
  }, []);

  const handleSendMessage = (event: any) => {
    event.preventDefault();
    socket.emit("operator:message.send", {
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

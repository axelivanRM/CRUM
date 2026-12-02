"use client";
import { useState, useEffect } from "react";
import { Message } from "@/types";
import { socket } from "@/lib/socket";
import TextInput from "../ui/inputs/TextInput";
import Button from "../ui/buttons/Button";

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
    <div>
      <TextInput onChange={(e) => setMessage(e.target.value)} />
      <Button onClick={handleSendMessage}>Enviar</Button>
    </div>
  );
}

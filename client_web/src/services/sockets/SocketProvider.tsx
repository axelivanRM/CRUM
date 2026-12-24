"use client";

import { useEffect } from "react";
import { socket } from "@/services/sockets/socket";

export default function SocketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Conectado:", socket.id);
    });

    socket.on("disconnect", (reason) => {
      console.log("Desconectado:", reason);
    });

    socket.on("connect_error", (error) => {
      console.error("Error de conexión:", error.message);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");
      socket.disconnect();
    };
  }, []);

  return <>{children}</>;
}

import { io } from "socket.io-client";

// Quita el "/api" del final (si lo tiene) para que no se interprete como namespace
const URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "");

export const socket = io(URL, {
  withCredentials: true,
  autoConnect: typeof window !== "undefined", // conecta solo en el navegador
});

socket.on("connect", () => console.log("Conectado:", socket.id));
socket.on("disconnect", (reason) => console.log("Desconectado:", reason));
socket.on("connect_error", (error) =>
  console.error("Error de conexión:", error.message),
);

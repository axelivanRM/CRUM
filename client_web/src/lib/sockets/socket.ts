import { io } from "socket.io-client";

// Quita el "/api" del final (si lo tiene) para que no se interprete como namespace
const URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "");

export const socket = io(URL, {
  withCredentials: true,
  autoConnect: false,
});
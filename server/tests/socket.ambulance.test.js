import { io } from "socket.io-client";

const socket = io("http://localhost:3001", {

  extraHeaders: {
    cookie:
      "token=50df80048481fea39aefcc16cd9a0a2694bb6ddbf8f46bb41e9a57a86428c453",
  },
});

socket.on("connect", () => {
  console.log("Conectado:", socket.id);
});

socket.on("disconnect", (reason) => {
  console.log("Desconectado:", reason);
});

socket.on("connect_error", (error) => {
  console.error("Error de conexión:", error.message);
});

socket.on("message", (message, callback) => {
  console.log("Mensaje recibido:", message);

  callback({
    received: true,
    receivedAt: new Date().toISOString(),
  });
});

import { io } from "socket.io-client";

const URL = process.env.NEXT_PUBLIC_API_URL;

export const socket = io(URL, {
  auth: {
    id: 1,
    role: "OPERATOR",
    test: true,
  },

  autoConnect: false,
});

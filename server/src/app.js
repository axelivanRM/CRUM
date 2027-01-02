import "dotenv/config";
import express from "express";
import http from "http";
import cors from "cors";

import { query } from "./config/database.config.js";
import params, { initParams } from "./config/params.config.js";

import notFound from "./middlewares/not-found.middleware.js";
import errorHandler from "./middlewares/error-handler.middleware.js";
import auth from "./middlewares/auth.middleware.js";
import { initializeSockets } from "./sockets/index.js";

import userRoutes from "./routes/users.route.js";
import authRoutes from "./routes/auth.route.js";
import emergenciesRoutes from "./routes/emergencies.route.js";
import operatorRoutes from "./routes/operator.route.js";
import trackingRoutes from "./routes/tracking.route.js";
import hospitalsRoutes from "./routes/hospitals.route.js";
import service from "./services/algorithm.service.js";
import ambulanceRoutes from "./routes/ambulance.route.js";
import assignmetsRoutes from "./routes/assignments.route.js";
import messageRoutes from "./routes/message.route.js";
import paramsRoutes from "./routes/params.route.js";

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares globales
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());

// API Routes
app.use("/users", userRoutes);
app.use("/auth", authRoutes);
app.use("/emergencies", auth.session, emergenciesRoutes);
app.use("/operator", auth.session, operatorRoutes);
app.use("/tracking", auth.session, trackingRoutes);
app.use("/hospitals", hospitalsRoutes);
app.use("/ambulance", auth.session, ambulanceRoutes);
app.use("/assignmets", assignmetsRoutes);
app.use("/message", auth.session, messageRoutes);
app.use("/params", paramsRoutes);
app.use("/algorithmTest", async (req, res) => {
  res.send(await service.manager(req.body));
});
// Manejo de errores
app.use(notFound);
app.use(errorHandler);

// An HTTP server is created so that Express can handle requests,
const httpServer = http.createServer(app);

// Iniciar el servidor y verificar la conexión a la base de datos
async function startServer() {
  try {
    httpServer.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });

    await query("SELECT 1");
    console.log("Database connection successful");

    initializeSockets(httpServer) && console.log("WebSocket server listening");

    await initParams();
    console.log("Initialized parameters:", params);
  } catch (error) {
    console.error(error.message);
  }
}

startServer();

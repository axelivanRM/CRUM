import { io } from "socket.io-client";
import { latLngToCell } from "h3-js";
import fs from "fs/promises"; // Para leer el JSON

// Configuración
const TOTAL_CLIENTES = 300;
const INTERVALO_MIN = 3000;
const INTERVALO_MAX = 3000;

// Resolución H3
const H3_RESOLUTION = 9;

// Límites geográficos de CDMX
const CDMX_BOUNDS = {
  minLat: 19.2,
  maxLat: 19.6,
  minLong: -99.36,
  maxLong: -98.94,
};

/*
const AMBULANCE_TYPES = ["BASIC", "ADVANCED", "INTENSIVE", "TRANSPORT"];
const OPERATIONAL_BASES = ["CRUM", "ERUM", "IMSS", "ISSSTE", "CRUZ_ROJA"];
*/
const AVAILABILITY_STATUSES = [
  "AVAILABLE",
  "UNAVAILABLE",
  "EN_ROUTE",
  "ON_SCENE",
  "HOSPITAL_REQUEST",
  "TRANSPORTING",
  "ON_HOSPITAL",
];
const RECEIVING_ASSIGNMENTS = [true, true, false];

const ambulancias = [];

// Generar número aleatorio entre mínimo y máximo
const aleatorio = (min, max) => Math.random() * (max - min) + min;

// Generar entero aleatorio
const aleatorioEntero = (min, max) => Math.floor(aleatorio(min, max + 1));

// Generar coordenada aleatoria dentro de CDMX
function generarCoordenadas() {
  const latitude = Number(
    aleatorio(CDMX_BOUNDS.minLat, CDMX_BOUNDS.maxLat).toFixed(7),
  );

  const longitude = Number(
    aleatorio(CDMX_BOUNDS.minLong, CDMX_BOUNDS.maxLong).toFixed(7),
  );

  return {
    latitude,
    longitude,
  };
}

// Generar payload aleatorio
function generarPayload(ambulanciaData) {
  // Generar coordenadas
  const { latitude, longitude } = generarCoordenadas();

  // Calcular índice H3 real a partir de las coordenadas
  const h3Index = latLngToCell(latitude, longitude, H3_RESOLUTION);

  return {
    data: {
      id: ambulanciaData.id,
      licensePlate: ambulanciaData.licensePlates,
      ambulanceType: ambulanciaData.ambulanceType,

      operationalBase: ambulanciaData.operationalBase,

      status:
        AVAILABILITY_STATUSES[
          aleatorioEntero(0, AVAILABILITY_STATUSES.length - 1)
        ],
      isReceivingAssignments:
        RECEIVING_ASSIGNMENTS[
          aleatorioEntero(0, RECEIVING_ASSIGNMENTS.length - 1)
        ],
      location: {
        latitude,
        longitude,
        h3Index,
      },
    },
    timestamp: new Date(),
    test: true, // Indica que es un envío de prueba
  };
}

let tokensData;

const fileData = await fs.readFile("tokens-ambulancias.json", "utf-8");
tokensData = JSON.parse(fileData);

console.log(`🚀 Iniciando simulación de ${TOTAL_CLIENTES} ambulancias...\n`);
// Crear clientes
for (let i = 0; i < tokensData.length; i++) {

  const ambulanciaData = tokensData[i];
  await new Promise((resolve) => setTimeout(resolve, aleatorioEntero(0, 500)));

  const socket = io("http://localhost:3000", {
    extraHeaders: {
      cookie: `token=${ambulanciaData.token}`, // tu id de ambulancia (el mismo que usas en auth)
    },
  });

  ambulancias.push(socket);

  // Programar siguiente envío
  function programarEnvio() {
    if (!socket.connected) return;

    const intervalo = aleatorioEntero(INTERVALO_MIN, INTERVALO_MAX);

    socket.dataTimeout = setTimeout(() => {
      if (!socket.connected) return;

      const payload = generarPayload(ambulanciaData);

      console.log(
        `📤 [Ambulancia ${ambulanciaData.licensePlates}] Enviando actualización`,
        {
          intervalo: `${intervalo} ms`,
          payload,
        },
      );

      socket.emit("ambulance:data.update", payload);

      // Programar siguiente envío
      programarEnvio();
    }, intervalo);
  }

  // Conexión
  socket.on("connect", () => {
    console.log(`✅ [Ambulancia ${ambulanciaData.id}]`);

    socket.user = {
      id :ambulanciaData.id,
      role: 'AMBULANCE',
    };

    // Iniciar envíos aleatorios
    programarEnvio();
  });

  // notificacion
  socket.on("notificationAssignment", (emergencyData) => {
    // Respuesta aleatoria true/false
    const response = Math.random() < 0.5;

    const payload = {
      id: ambulanciaData.id, // tu id de ambulancia (el mismo que usas en auth)
      response, // boolean
    };

    console.log(
      `📥 [Ambulancia ${ambulanciaData.id}] Asignación recibida. Responde: ${response}`,
    );

    // Emitir de vuelta al backend
    socket.emit("ambulance:response", payload);
  });

  // Desconexión
  socket.on("disconnect", (reason) => {
    console.log(`❌ [Ambulancia ${i + 1}] Desconectada: ${reason}`);

    clearTimeout(socket.dataTimeout);
  });

  // Errores
  socket.on("connect_error", (err) => {
    console.error(`⚠️ [Ambulancia ${i + 1}] Error:`, err.message);
  });
}

// Detener simulación con Ctrl + C
process.on("SIGINT", () => {
  console.log("\n🛑 Deteniendo simulación...");

  ambulancias.forEach((socket) => {
    clearTimeout(socket.dataTimeout);
    socket.disconnect();
  });

  process.exit(0);
});

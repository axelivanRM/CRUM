import { io } from "socket.io-client";

const TOKEN_OPERADOR = "15ac6853b443bf72ba7f9435371c16b75c9844739f3aad12636175e0d105ebbb";

const idOperator = 2;
const username = "operador@gmail.com";
const role = "OPERATOR";

const socket = io("http://localhost:3000", {
  extraHeaders: {
    cookie: `token=${TOKEN_OPERADOR}`,
  },
});

socket.on("connect", () => {
  socket.user = {
  idOperator,
  username,
  role
}
  console.log(`✅ [OPERATOR ${socket.user.idOperator}] conectado`);
});


socket.on("notificationAlternatives", (typeAndAlternatives) => {
  const { ambulanceType, alternatives } = typeAndAlternatives ?? {};
  const list = Array.isArray(alternatives) ? alternatives : [];

  // 1. Elegir al azar: ~20% de probabilidad de rechazar todas (false)
  const rejectAll = Math.random() < 0.2;
  const selected = rejectAll || list.length === 0
    ? false
    : list[Math.floor(Math.random() * list.length)];

  // 2. Payload de vuelta: id del OPERADOR + la elegida (o false)
  const payload = {
    id: idOperator,
    key: typeAndAlternatives.key,    // ⚠️ debe coincidir con idOperator del waitForResponse
    response: selected,     // objeto ambulancia o false
  };

  console.log(
    `🧑‍✈️ [OPERATOR ${payload.id}] tipo=${ambulanceType} ` +
    `alternatives=${list.length} → ${selected ? `eligió ${selected.id}` : "rechazó todas"}`
  );

  // 3. Emitir de vuelta
  socket.emit("operator:response", payload);
});

socket.on('alert:ambulance', (payload) => {
  console.log('🔔 Alerta recibida:', payload);
});



socket.on('chat:receiveOperator', (payload) => {
  console.log('📥 Mensaje recibido de la ambulancia:', payload);

  // Si el mensaje es de la ambulancia, esperamos 30 segundos y respondemos
  if (payload.senderRole === 'AMBULANCE') {
    console.log('⏳ Esperando 30 segundos para responder...');

    setTimeout(() => {
      const respuestaOperador = {
        emergencyId: payload.emergencyId,
        senderId: 0, 
        senderRole: "OPERATOR",
        recipient: 400, 
        message: "Entendido, ¿cuál es el estado actual del paciente?", 
        timestamp: new Date().toISOString()
      };

      socket.emit('chat:sendOperator', respuestaOperador);
      console.log('📤 Respuesta automática enviada a la ambulancia:', respuestaOperador);

    }, 30000); // 30000 milisegundos = 30 segundos
  }
});

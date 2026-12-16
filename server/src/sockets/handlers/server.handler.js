import { getIO } from "./../index.js";

function sendEmergency(ambulanceId, emergencyData) {

  if (ambulanceId == null) return;

  const io = getIO();

  const room = `user:${ambulanceId}`;

  io.to(room).emit("notificationAssignment", emergencyData);
}

function sendAlternatives(operatorId, typesAndAlternatives) {

  console.log("sendAlternatives"); console.log("--------------------");
  console.log(operatorId, typesAndAlternatives);
  if (operatorId == null) return;

  const io = getIO();

  const room = `user:${operatorId}`;

  io.to(room).emit("notificationAlternatives", typesAndAlternatives);
}

function sendAmbulanceResponse(assignedAmbulance, assignmentId, emergencyId, idOperator) {
  if (idOperator == null) return;

  console.log(
    "sendAmbulanceResponse",
    assignedAmbulance, assignmentId, emergencyId, idOperator
  );

  const io = getIO();
  const room = `user:${idOperator}`;

  // Emitimos un objeto estructurado para que el frontend sepa exactamente qué actualizar
  io.to(room).emit("ambulance:assigned", {
    emergencyId: emergencyId,
    assignmentId: assignmentId, // Necesitamos saber qué tarjeta de la UI actualizar
    ambulance: assignedAmbulance, // El objeto completo de la ambulancia (con placas, tipo, etc.)
  });
}

const handler = {
  sendEmergency,
  sendAlternatives,
  sendAmbulanceResponse
};

export default handler;

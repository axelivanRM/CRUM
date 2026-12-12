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

const handler = {
  sendEmergency,
  sendAlternatives
};

export default handler;

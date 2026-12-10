import service from "../services/operator.service.js";

async function getData(req, res) {
  const response = await service.getData(req.user.id);

  return res.status(200).json({
    success: true,
    message: "Datos obtenidos correctamente",
    data: response,
  });
}

async function sendMessage(req, res) {
  const { assignmentId, senderId, receiverId, content, sentAt } = req.body;

  const response = await service.sendMessage(
    assignmentId,
    senderId,
    receiverId,
    content,
    sentAt,
  );

  return res.status(200).json({
    success: true,
    message: "Mensaje enviado correctamente",
    data: response,
  });
}

const controller = {
  getData,
  sendMessage,
};

export default controller;

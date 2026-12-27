import service from "../services/message.service.js";

async function sendMessage(req, res) {
  const { assignmentId, senderId, receiverId, content, sentAt } = req.body;

  const response = await service.sendMessage(
    assignmentId,
    senderId,
    receiverId,
    content,
    sentAt,
  );

  if (response) {
    return res.status(200).json({
      success: true,
      message: "Mensaje enviado correctamente",
      data: response,
    });
  } else {
    return res.status(500).json({
      success: false,
      message: "Error al enviar el mensaje",
    });
  }
}

const controller = {
  sendMessage,
};

export default controller;

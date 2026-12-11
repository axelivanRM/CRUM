// On data update, update the ambulance map
import { getIO } from "./../index.js";

function message(socket, data) {
  console.log(data);

  socket.emit("operator:message.receive", {
    assignmentId: data.assignmentId,
    timestamp: data.timestamp,
    content: data.content,
  });

  //console.log(getAmbulances());
}

function confirmAndSendMessage(socket, data){
    const io = getIO();
    io.to(`user:${data.recipient}`).emit('chat:receiveAmbulance', data);
    socket.emit('chat:receiveOperator', data);
    console.log(`user:${data.recipient}`,data);
}

const handler = {
  message,
  confirmAndSendMessage
};

export default handler;

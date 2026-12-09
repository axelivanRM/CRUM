// On data update, update the ambulance map
import { getIO } from "./../index.js";

function message(socket, data) {
  console.log(socket, data);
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

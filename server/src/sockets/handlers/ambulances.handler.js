import ambulances from "../../config/ambulances.config.js";
import { resolveResponse } from "../../utils/ambulanceResponseExchange.js";
import { getIO } from "./../index.js";

// On data update, update the ambulance map
function dataUpdate(socket, data) {
  ambulances.set(socket.user.id, data);
  if(socket.user.id == 426){
    console.log(ambulances.get(426));
  }
}

function receiveResponse(socket, data){
  console.log("receiveResponse");console.log("---------------------------");
  console.log(`id: ${socket.user.id} payload: ${JSON.stringify(data)}`);
  const handled = resolveResponse(data.id, data);
  console.log("resolveResponse");
   if (!handled) console.log(`[AMB ${data.id}] respuesta sin esperador, ignorada`);
}

function alertResponse(socket, data){
  const io = getIO();
  const payload ={
    ambulanceId: socket.user.id,
    data: data,
    timeStamp: new Date()
  };

  io.to(`user:${data.idOperator}`).emit('alert:ambulance', payload);
  console.log(`user:${data.idOperator}`,payload);
}


function confirmAndSendMessage(socket, data){
  const io = getIO();
  io.to(`user:${data.recipient}`).emit('chat:receiveOperator', data);
  socket.emit('chat:receiveAmbulance', data);
  console.log(`user:${data.recipient}`,data);
}


function disconnect(socket) {
  ambulances.delete(socket.user.id);
}

const handler = {
  dataUpdate,
  receiveResponse,
  alertResponse,
  confirmAndSendMessage,
  disconnect,
};

export default handler;

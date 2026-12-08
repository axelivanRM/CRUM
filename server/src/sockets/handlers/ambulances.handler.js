import ambulances from "../../config/ambulances.config.js";
import { resolveResponse } from "../../utils/ambulanceResponseExchange.js";

// On data update, update the ambulance map
function dataUpdate(socket, data) {
  ambulances.set(socket.user.id, data);
  //console.log(ambulances.get(400));
}

function receiveResponse(socket, data){
  console.log("receiveResponse");console.log("---------------------------");
  console.log(`id: ${socket.user.id} payload: ${JSON.stringify(data)}`);
  const handled = resolveResponse(data.id, data);
  console.log("resolveResponse");
   if (!handled) console.log(`[AMB ${data.id}] respuesta sin esperador, ignorada`);
}


function disconnect(socket) {
  ambulances.delete(socket.user.id);
}

const handler = {
  dataUpdate,
  receiveResponse,
  disconnect,
};

export default handler;

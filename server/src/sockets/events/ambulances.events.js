import handler from "../handlers/ambulances.handler.js";

// Events for ambulance socket connections
function events(socket) {

  socket.on("ambulance:data.update", (data) => {
    handler.dataUpdate(socket, data);
    
  });

  socket.on("ambulance:response",(data) =>{
    handler.receiveResponse(socket, data);
  });

  socket.on("operator:response", (data) =>{
    console.log("llego el mensaje:operator:response");
    handler.receiveResponse(socket,data);
  })

  socket.on('alert:operator',(data)=>{
    handler.alertResponse(socket,data);
  })

  socket.on('chat:sendAmbulance', (data)=>{
    handler.confirmAndSendMessage(socket,data);
  })

  socket.on("disconnect", () => {
    handler.disconnect(socket);
  });
}

export default events;

import handler from "../handlers/operators.handler.js";

// Events for ambulance socket connections
function events(socket) {
  socket.on("operator:message.send", (data) => {
    handler.message(socket, data);
  });

  socket.on('chat:sendOperator', (data)=>{
    handler.confirmAndSendMessage(socket, data);
  })

}

export default events;

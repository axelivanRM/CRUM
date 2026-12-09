// On data update, update the ambulance map
function message(socket, data) {
  console.log(data);

  socket.emit("operator:message.receive", {
    assignmentId: data.assignmentId,
    timestamp: data.timestamp,
    content: data.content,
  });

  //console.log(getAmbulances());
}

const handler = {
  message,
};

export default handler;

// On data update, update the ambulance map
function message(socket, data) {
  console.log(data);

  socket.emit("operator:message.receive", {
    success: true,
    message: "XD",
  });
  //console.log(getAmbulances());
}

const handler = {
  message,
};

export default handler;

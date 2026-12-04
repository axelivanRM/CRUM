// On data update, update the ambulance map
function message(socket, data) {
  console.log(socket, data);
  //console.log(getAmbulances());
}

const handler = {
  message,
};

export default handler;

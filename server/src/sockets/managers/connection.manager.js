import ambulancesEvents from "../events/ambulances.events.js";
import operatorsEvents from "../events/operators.events.js";

// Register a new socket connection and join the appropriate rooms based on user role
function register(socket) {
  const { id, username, role } = socket.user;

  //console.log(
    //`[WebSocket] USER CONNECTED: id: ${id}, username: ${username}, role: ${role}`,
  //);

  // Individual room for the user
  socket.join(`user:${id}`);

  // Role-based room for the user (excluding role "ADMIN")
  if (role != "ADMIN") {
    socket.join(`role:${role}`);
  }

  // Set up event listeners for events
  ambulancesEvents(socket);
  operatorsEvents(socket);
}

const manager = {
  register,
};

export default manager;

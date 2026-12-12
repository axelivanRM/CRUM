import service from "../../services/auth.service.js";

// An socket server is created to get hook into the HTTP server and handle WebSocket connections
//so that socket can transform the HTTP request into a WebSocket request.
async function authenticateSession(socket, next) {
  // Get the token from the socket handshake
  const token = socket.handshake.headers.cookie?.split("=")[1];

  if (!token) {
    return {
      success: false,
      message: "Token not provided",
    };
  }

  // Check if the token is valid and get the user data
  const data = await service.validateToken(token);

  

  if (!data) {
    return {
      success: false,
      message: "Invalid token",
    };
  }

  // Attach the user data to the socket object
  socket.user = data.user;
    if(token == "0c7020a3a331bbe5780917295c8e6b41dfeb998e2855cc6c4e659e83bdb2b892"){
    console.log(socket.user);
  }

  next();
}

const middleware = {
  authenticateSession,
};

export default middleware;

import service from "../services/auth.service.js";

async function authenticateSession(req, res, next) {
  const token = req.headers.cookie?.split("=")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Token not provided",
    });
  }

  // Check if the token is valid and get the user data
  const data = await service.validateToken(token);

  if (!data) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }

  console.log("data",data)
  req.user = data.user;

  next();
}

function operator(req, res, next) {
  const role = req.user.role;

  if (req.user.role !== "OPERATOR" && req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Acceso solo a operadores.",
    });
  }

  next();
}

function ambulance(req, res, next) {
  const role = req.user.role;

  if (role !== "AMBULANCE") {
    return res.status(403).json({
      success: false,
      message: "Acceso solo a ambulancias.",
    });
  }

  next();
}

const middleware = {
  authenticateSession,
  operator,
  ambulance,
};

export default middleware;

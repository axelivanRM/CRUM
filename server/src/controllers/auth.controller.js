import service from "../services/auth.service.js";

export async function login(req, res) {
  const { username, password } = req.body;
  
  const result = await service.login({ username, password });

  if (!result) {
    return res.status(500).json({
      success: false,
      message: "Credenciales incorrectas.",
      error: {
        code: "Error in login service",
        details: [
          {
            field: result,
          },
        ],
      },
    });
  }

  res.cookie("token", result.session.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 8 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    success: true,
    message: "Usuario autenticado exitosamente",
    data: {
      ...result,
    },
  });
}

export async function verifyToken(req, res) {
  const token = req.headers.authorization?.split(" ")[1];
  const result = await service.validateToken(token);

  if (!result) {
    return res.status(401).json({
      success: false,
      message: "Token inválido o expirado.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Token válido.",
    data: {
      ...result,
    },
  });
}

export async function logOut(req, res) {

  const token = req.headers.cookie?.split("=")[1];
  try{
    const result = await service.logout(token);

    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
    
    return res.status(200).json({ success: true, message: "Sesión cerrada", data: result });
    
  }catch(error){
    console.error("Logout error:", error);
    return res.status(500).json({
      success: false,
      message: "No se pudo cerrar la sesión. Intenta de nuevo.",
    });
  }
}

const controller = { login, verifyToken, logOut };
export default controller;

import service from "../services/auth.service.js";

export async function loginController(req, res) {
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

  return res.status(201).json({
    success: true,
    message: "Usuario autenticado exitosamente",
    data: {
      result,
    },
  });
}

const controller = { loginController };
export default controller;

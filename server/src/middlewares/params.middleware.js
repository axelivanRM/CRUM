import { paramsUpdateSchema } from "../schemas/params.schema.js";

async function validateParamsUpdate(req, res, next) {
  const result = paramsUpdateSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Datos de parámetros inválidos.",
      error: {
        code: "Error in middleware params",
        details: result.error.issues.map(({ path, message }) => ({
          field: path.join("."),
          message,
        })),
      },
    });
  }

  if (Object.keys(result.data).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Debe enviar al menos un parámetro para actualizar.",
    });
  }

  req.body = result.data;
  next();
}

const middleware = { validateParamsUpdate };
export default middleware;
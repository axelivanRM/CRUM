import { hospitalSchema } from "../schemas/hospital.schema.js";

async function validateHospitalRequest(req, res, next) {
  const result = hospitalSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Datos del hospital inválidos.",
      error: {
        code: "Error in middleware hospitals",
        details: result.error.issues.map(({ path, message }) => ({
          field: path.join("."),
          message,
        })),
      },
    });
  }

  req.body = result.data;
  next();
}

const middleware = { validateHospitalRequest };
export default middleware;
import { hospitalSchema, hospitalUpdateSchema } from "../schemas/hospital.schema.js";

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

async function validateHospitalUpdate(req, res, next) {

  console.log("middleware", req.params.id, req.body);
  const result = hospitalUpdateSchema.safeParse(req.body);

  if (!result.success) {
    console.log("no paso")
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

  next();
}


const middleware = { validateHospitalRequest, validateHospitalUpdate };
export default middleware;
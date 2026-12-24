import { adminSchema } from "../schemas/admin.schema.js";
import { operatorSchema } from "../schemas/operator.schema.js";
import { ambulanceSchema } from "../schemas/ambulance.schema.js";
import { userUpdateSchema } from "../schemas/userUpdate.schema.js";


import service from "../services/users.service.js";

async function validateRegistrationRequest(req, res, next) {
  let schema;

  // Identify role
  switch (req.params.role) {
    case "admin":
      schema = adminSchema;
      break;
    case "operator":
      schema = operatorSchema;
      break;
    case "ambulance":
      schema = ambulanceSchema;
      break;
    default:
      return res.status(404);
  }

  // Verify schema
  const result = schema.safeParse(req.body);

  // If the payload does not match the role-specific schema,
  // return the validation details so the client can correct the request.
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Datos del usuario inválidos.",
      error: {
        code: "Error in middleware users",
        details: result.error.issues.map(({ path, message }) => ({
          field: path.join("."),
          message,
        })),
      },
    });
  }

  // Ensure the username is unique in the users table before continuing.
  if (await service.userExists(req.body.username)) {
    return res.status(409).json({
      success: false,
      message: "El usuario ya existe en la base de datos",
      error: {
        code: "Error in middleware users",
        details: [
          {
            field: result.data,
          },
        ],
      },
    });
  }

  // If the role is admin, validate the access password before proceeding.
  if (req.params.role === "admin") {
    if (req.body.accessPassword !== process.env.ADMIN_ACCESS_PASSWORD) {
      return res.status(403).json({
        success: false,
        message: "Contraseña de acceso incorrecta",
        error: {
          code: "Error in middleware users",
          details: [
            {
              field: req.body.accessPassword,
              message: "Incorrect access password",
            },
          ],
        },
      });
    }
  }

  req.body = result.data;
  next();
}


async function validateUpdateRequest(req, res, next) {
  // Limpiar campos vacíos para no validar lo que no se editó
  const cleanedBody = Object.fromEntries(
    Object.entries(req.body).filter(
      ([, value]) => value !== "" && value !== null && value !== undefined,
    ),
  );

  const result = userUpdateSchema.safeParse(cleanedBody);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Datos del usuario inválidos.",
      error: {
        code: "Error in middleware users",
        details: result.error.issues.map(({ path, message }) => ({
          field: path.join("."),
          message,
        })),
      },
    });
  }
  next();
}


const middleware = { validateRegistrationRequest, validateUpdateRequest  };

export default middleware;

import * as z from "zod";
import { ambulanceSchema } from "./ambulance.schema.js";
import { operatorSchema } from "./operator.schema.js";


// Campos específicos de ambulancia (opcionales)
const ambulanceUpdate = ambulanceSchema.partial();

// Campos específicos de operador (opcionales)
const operatorUpdate = operatorSchema.partial();

// Unión de todos los campos posibles en update
export const userUpdateSchema = z.object({
  ...ambulanceUpdate.shape,
  ...operatorUpdate.shape,
});
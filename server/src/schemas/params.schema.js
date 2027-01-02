import * as z from "zod";

const requiredNumber = (msg, min, max, minMsg, maxMsg) =>
  z.preprocess(
    (v) => (v === "" || v == null ? undefined : Number(v)),
    z
      .number({ error: msg })
      .min(min, { error: minMsg })
      .max(max, { error: maxMsg }),
  );

export const paramsSchema = z.object({
  emergencyDuplicateRadius: requiredNumber(
    "El radio de duplicidad es obligatorio",
    0,
    5000,
    "El radio no puede ser negativo",
    "El radio no puede superar los 5000 metros",
  ),
  timeMaxSeconds: requiredNumber(
    "El tiempo máximo es obligatorio",
    60,
    7200,
    "El tiempo máximo debe ser al menos 60 segundos",
    "El tiempo máximo no puede superar 7200 segundos",
  ),
  timeOutAmbulanceResponse: requiredNumber(
    "El timeout de respuesta es obligatorio",
    5000,
    60000,
    "El timeout debe ser al menos 5000 ms",
    "El timeout no puede superar 60000 ms",
  ),
});

export const paramsUpdateSchema = paramsSchema.partial().strict();
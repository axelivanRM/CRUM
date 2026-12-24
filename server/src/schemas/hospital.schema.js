import * as z from "zod";

export const hospitalSchema = z.object({
  name: z
    .string({ error: "El nombre es obligatorio" })
    .trim()
    .min(1, { error: "El nombre es obligatorio" })
    .max(150, { error: "El nombre no puede superar los 150 caracteres" }),

  contact_phone: z
    .string()
    .trim()
    .max(10, { error: "El teléfono no puede superar los 10 caracteres" })
    .optional(),

  latitude: z.coerce
    .number({ error: "La latitud es obligatoria" })
    .min(-90, { error: "Latitud inválida" })
    .max(90, { error: "Latitud inválida" }),
  longitude: z.coerce
    .number({ error: "La longitud es obligatoria" })
    .min(-180, { error: "Longitud inválida" })
    .max(180, { error: "Longitud inválida" }),
});

export const hospitalUpdateSchema = hospitalSchema.partial();
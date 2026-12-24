import {query} from "../config/database.config.js";

export async function getAssignments(search) {
  const conditions = [];
  const values = [];
  let idx = 1;

  // Mapa inverso: etiqueta en español (minúsculas, sin acentos) -> valor en BD
  const STATUS_MAP = {
    buscando: "SEARCHING",
    asignando: "ASSIGNING",
    "aprobacion pendiente": "PENDING_APPROVAL",
    aprobacion: "PENDING_APPROVAL",
    pendiente: "PENDING_APPROVAL",
    "en camino": "EN_ROUTE",
    "en servicio": "ON_SCENE",
    "solicitud hospitalaria": "HOSPITAL_REQUEST",
    transporte: "TRANSPORTING",
    "en hospital": "ON_HOSPITAL",
    "conexion perdida": "CONNECTION_LOST",
    conexion: "CONNECTION_LOST",
    completada: "COMPLETED",
    cancelada: "CANCELLED",
  };

  const TYPE_MAP = {
    traslado: "TRANSPORT",
    basica: "BASIC",
    avanzada: "ADVANCED",
    intensiva: "INTENSIVE",
  };

  if (search) {
    // Normalizar: minúsculas y quitar acentos
    const normalize = (s) =>
      s
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const term = normalize(search);

    // Buscar coincidencia parcial en las claves de los mapas
    const matchedStatusKey = Object.keys(STATUS_MAP).find((k) =>
      term.includes(k),
    );
    const matchedTypeKey = Object.keys(TYPE_MAP).find((k) =>
      term.includes(k),
    );

    const mappedStatus = matchedStatusKey ? STATUS_MAP[matchedStatusKey] : null;
    const mappedType = matchedTypeKey ? TYPE_MAP[matchedTypeKey] : null;

    const searchConditions = [
      `COALESCE(e.description, '') ILIKE $${idx}`,
      `COALESCE(am.license_plate, '') ILIKE $${idx}`,
      `TO_CHAR(a.assigned_at, 'DD/MM/YYYY HH24:MI') ILIKE $${idx}`,
      `TO_CHAR(a.assigned_at, 'YYYY-MM-DD HH24:MI') ILIKE $${idx}`,
      `TO_CHAR(a.assigned_at, 'HH24:MI') ILIKE $${idx}`,
      `a.numeric_rating::text ILIKE $${idx}`,
      `COALESCE(a.comment, '') ILIKE $${idx}`,
      `a.status ILIKE $${idx}`,
      `a.requested_ambulance_type ILIKE $${idx}`,
    ];
    values.push(`%${search}%`);
    idx++;

    if (mappedStatus) {
      searchConditions.push(`a.status = $${idx++}`);
      values.push(mappedStatus);
    }
    if (mappedType) {
      searchConditions.push(`a.requested_ambulance_type = $${idx++}`);
      values.push(mappedType);
    }

    conditions.push(`(${searchConditions.join(" OR ")})`);
  }

  const where =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const result = await query(
    `SELECT
      a.assignment_id,
      e.description AS description,
      am.license_plate AS ambulance_plate,
      a.requested_at,
      a.assigned_at,
      a.requested_ambulance_type,
      a.numeric_rating,
      a.comment,
      a.status
    FROM assignments a
    LEFT JOIN emergencies e ON a.emergency_id = e.emergency_id
    LEFT JOIN ambulances am ON a.ambulance_id = am.ambulance_id
    ${where}
    ORDER BY a.assigned_at DESC NULLS LAST`,
    values,
  );

  return result.rows.map((row) => ({
    id: row.assignment_id,
    emergencyDescription: row.description,
    ambulancePlate: row.ambulance_plate,
    requestedAt: row.requested_at,
    assignedAt: row.assigned_at,
    requestedAmbulanceType: row.requested_ambulance_type,
    numericRating: row.numeric_rating,
    comment: row.comment,
    status: row.status,
  }));
}

const service = { getAssignments };

export default service;

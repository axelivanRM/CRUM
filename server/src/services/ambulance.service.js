import { query } from "../config/database.config.js";

async function getData(id) {
  const result = (
    await query(
      `SELECT a.assignment_id, a.assigned_at, a.status, e.operator_id, e.emergency_type, e.status AS emergency_status, e.description, e.latitude, e.longitude FROM assignments AS a INNER JOIN emergencies AS e ON a.emergency_id = e.emergency_id WHERE a.ambulance_id = $1 AND a.status NOT IN ('COMPLETED', 'CANCELLED') ORDER BY a.assigned_at DESC LIMIT 1;`,
      [id],
    )
  ).rows[0];

  if (!result) {
    return null;
  }

  const assignment = {
    id: result.assignment_id,
    assignedAt: result.assigned_at,
    status: result.status,
    emergency: {
      operatorId: result.operator_id,
      emergencyType: result.emergency_type,
      status: result.emergency_status,
      description: result.description,
      location: {
        latitude: result.latitude,
        longitude: result.longitude,
      },
    },
  };

  return assignment;
}

const service = {
  getData,
};

export default service;

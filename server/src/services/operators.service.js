import { query } from "../config/database.config.js";

async function getData(id) {
  // Retrieve active emergencies for the operator
  const emergencies = (
    await query(
      "SELECT emergency_id, contact_phone, emergency_type, status, description, latitude, longitude FROM emergencies WHERE operator_id = $1 AND status = 'ACTIVE'",
      [id],
    )
  ).rows;

  // For each emergency, retrieve its assignments and attach them to the emergency object
  for (const emergency of emergencies) {
    const assignments = (
      await query(
        "SELECT assignment_id, emergency_id, assignments.ambulance_id, requested_ambulance_type, status, ambulance_type, license_plate, operational_base FROM assignments LEFT JOIN ambulances ON assignments.ambulance_id = ambulances.ambulance_id WHERE emergency_id = $1",
        [emergency.emergency_id],
      )
    ).rows;
    emergency.assignments = assignments.map((assignment) => ({
      id: assignment.assignment_id,
      emergencyId: assignment.emergency_id,
      ambulanceId: assignment.ambulance_id,
      requestedAmbulanceType: assignment.requested_ambulance_type,
      status: assignment.status,
      ambulance: assignment.ambulance_id
        ? {
            id: assignment.ambulance_id,
            ambulanceType: assignment.ambulance_type,
            licensePlate: assignment.license_plate,
            operationalBase: assignment.operational_base,
          }
        : null,
    }));

    for (const assignment of emergency.assignments) {
      const tracking = (
        await query(
          "SELECT tracking_id, timestamp, event, content FROM tracking WHERE assignment_id = $1",
          [assignment.id],
        )
      ).rows;
      assignment.tracking = tracking.length > 0 ? tracking : null;
    }
  }

  return emergencies;
}

const service = {
  getData,
};

export default service;

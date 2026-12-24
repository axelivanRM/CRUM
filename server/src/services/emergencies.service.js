import { query } from "../config/database.config.js";
import { calculateLinearDistance } from "../utils/geo-functions.js";
import params from "../config/params.config.js";
import geoCode from "../utils/geocode.js";

// Retrieve every emergency that has not been closed, newest first.
async function getActiveEmergencies() {
  const result = await query(
    `SELECT *
       FROM emergencies
       WHERE status = 'ACTIVE'
       ORDER BY started_at DESC`,
  );

  return result.rows;
}

// Check for emergencies that are within a certain distance of the new emergency.
async function findDuplicateEmergency(emergency) {
  const { latitude, longitude } = emergency.location;
  const activeEmergencies = await getActiveEmergencies();
  let duplicatedEmergencies = [];

  for (const activeEmergency of activeEmergencies) {
    const distance = calculateLinearDistance(
      { latitude, longitude },
      {
        latitude: activeEmergency.latitude,
        longitude: activeEmergency.longitude,
      },
    );
    if (distance <= params.emergencyDuplicateRadius) {
      duplicatedEmergencies.push(activeEmergency);
    }
  }

  return duplicatedEmergencies.length > 0 ? duplicatedEmergencies : null;
}

// Insert an emergency using parameterized SQL and return its generated ID.
async function createEmergency({
  operatorId,
  contactPhone,
  emergencyType,
  description,
  location,
}) {
  const result = await query(
    `INSERT INTO emergencies
        (operator_id, contact_phone, emergency_type, description, latitude, longitude)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
    [
      operatorId,
      contactPhone,
      emergencyType,
      description,
      location.latitude,
      location.longitude,
    ],
  );

  return result.rows[0];
}

async function createAssignment({ emergencyId, requestedAmbulanceType }) {
  const result = await query(
    `INSERT INTO assignments
        (emergency_id, requested_ambulance_type)
       VALUES ($1, $2)
       RETURNING *`,
    [emergencyId, requestedAmbulanceType],
  );
  return result.rows[0];
}

async function newEmergency(emergencyData) {
  const emergency = await createEmergency(emergencyData);
  let assignments = [];

  for (const ambulanceRequest of emergencyData.ambulances.requests) {
    for (let i = 0; i < ambulanceRequest.quantity; i++) {
      const assignment = await createAssignment({
        emergencyId: emergency.emergency_id,
        requestedAmbulanceType: ambulanceRequest.ambulanceType,
      });
      assignments.push(assignment);
    }
  }

  // EJECUTAR INTERMEDIARIO

  return {
    id: emergency.emergency_id,
    //operatorId: emergency.operator_id,
    contactPhone: emergency.contact_phone,
    emergencyType: emergency.emergency_type,
    description: emergency.description,
    //location: {
    latitude: emergency.latitude,
    longitude: emergency.longitude,
    //},
    status: emergency.status,
    assignments: assignments.map((assignment) => ({
      id: assignment.assignment_id,
      //emergencyId: assignment.emergency_id,
      //ambulanceId: assignment.ambulance_id,
      requestedAmbulanceType: assignment.requested_ambulance_type,
      status: assignment.status,
      ambulance: null, // This will be populated later when the assignment is accepted and an ambulance is assigned
      tracking: null, // This will be populated later when the assignment is accepted and an ambulance is assigned
    })),
  };
}

export async function getEmergencies(search) {
  try {
    const conditions = [];
    const values = [];
    let idx = 1;

    if (search) {
      const TYPE_MAP = { alta: "HIGH", media: "MEDIUM", baja: "LOW" };
      const STATUS_MAP = {
        activa: "ACTIVE",
        completada: "COMPLETED",
        cancelada: "CANCELLED",
      };

      const term = search.trim().toLowerCase();
      const mappedType = TYPE_MAP[term];
      const mappedStatus = STATUS_MAP[term];

      const searchConditions = [
        `operators.full_name ILIKE $${idx}`,
        `emergencies.contact_phone ILIKE $${idx}`,
        `emergencies.emergency_type ILIKE $${idx}`,
        `emergencies.status ILIKE $${idx}`,
        `emergencies.address ILIKE $${idx}`,
        `COALESCE(emergencies.description, '') ILIKE $${idx}`,
        `TO_CHAR(emergencies.started_at, 'DD/MM/YYYY HH24:MI') ILIKE $${idx}`,
        `TO_CHAR(emergencies.started_at, 'YYYY-MM-DD HH24:MI') ILIKE $${idx}`,
        `TO_CHAR(emergencies.started_at, 'HH24:MI') ILIKE $${idx}`,
      ];
      values.push(`%${search}%`);
      idx++;

      if (mappedType) {
        searchConditions.push(`emergencies.emergency_type = $${idx++}`);
        values.push(mappedType);
      }
      if (mappedStatus) {
        searchConditions.push(`emergencies.status = $${idx++}`);
        values.push(mappedStatus);
      }

      conditions.push(`(${searchConditions.join(" OR ")})`);
    }

    const where =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const result = await query(
      `SELECT
        emergencies.emergency_id,
        emergencies.operator_id,
        operators.full_name,
        emergencies.contact_phone,
        emergencies.emergency_type,
        emergencies.status,
        emergencies.description,
        emergencies.latitude,
        emergencies.longitude,
        emergencies.address,
        emergencies.started_at,
        emergencies.closed_at
      FROM emergencies
      LEFT JOIN operators ON emergencies.operator_id = operators.operator_id
      ${where}
      ORDER BY emergencies.started_at DESC`,
      values,
    );

    const emergencies = result.rows;

    // Geocodificar solo las que no tienen address
    for (const e of emergencies) {
      if (!e.address && e.latitude != null && e.longitude != null) {
        try {
          const address = await geoCode.reverseGeocode(e.latitude, e.longitude);
          if (address) {
            await query(
              "UPDATE emergencies SET address = $1 WHERE emergency_id = $2",
              [address, e.emergency_id],
            );
            e.address = address;
          }
        } catch (error) {
          console.error(
            `Error geocodificando emergencia ${e.emergency_id}:`,
            error.message,
          );
        }
      }
    }

    return {
      success: true,
      data: emergencies.map((e) => ({
        id: e.emergency_id,
        operatorName: e.full_name,
        contactPhone: e.contact_phone,
        emergencyType: e.emergency_type,
        status: e.status,
        description: e.description,
        address: e.address || null,
        location: {
          latitude: Number(e.latitude),
          longitude: Number(e.longitude),
        },
        startedAt: e.started_at,
        closedAt: e.closed_at,
      })),
    };
  } catch (error) {
    console.error("getEmergencies error:", error);
    return { success: false, message: "Error fetching emergencies" };
  }
}


const service = {
  getActiveEmergencies,
  findDuplicateEmergency,
  newEmergency,
  getEmergencies,
};

export default service;

import { query } from "../config/database.config.js";
import emitSafely from "../sockets/utils/emitSafely.js";

async function getData(id) {
  const activeEmergencies = await getActiveEmergencies(id);
  const hospitals = await getHospitals();

  return {
    activeEmergencies,
    hospitals,
  };
}

async function getActiveEmergencies(operatorId) {
  // Retrieve active emergencies for the operator
  const activeEmergencies = (
    await query(
      "SELECT emergency_id, contact_phone, emergency_type, status, description, latitude, longitude FROM emergencies WHERE operator_id = $1 AND status = 'ACTIVE'",
      [operatorId],
    )
  ).rows;

  // For each emergency, retrieve its assignments and attach them to the emergency object
  for (const emergency of activeEmergencies) {
    emergency.id = emergency.emergency_id;
    delete emergency.emergency_id;
    emergency.contactPhone = emergency.contact_phone;
    delete emergency.contact_phone;
    emergency.emergencyType = emergency.emergency_type;
    delete emergency.emergency_type;
    emergency.location = {
      latitude: emergency.latitude,
      longitude: emergency.longitude,
    };
    delete emergency.latitude;
    delete emergency.longitude;

    const assignments = (
      await query(
        "SELECT assignment_id, emergency_id, assignments.ambulance_id, requested_ambulance_type, status, ambulance_type, license_plate, operational_base FROM assignments LEFT JOIN ambulances ON assignments.ambulance_id = ambulances.ambulance_id WHERE emergency_id = $1",
        [emergency.id],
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
        : [],
    }));

    for (const assignment of emergency.assignments) {
      const messages = (
        await query(
          "SELECT message_id, assignment_id, sender_id, receiver_id, content, received_at, read_at, status FROM messages WHERE assignment_id = $1",
          [assignment.id],
        )
      ).rows;
      assignment.messages =
        messages.length > 0
          ? messages.map((message) => ({
              id: message.message_id,
              assignmentId: message.assignment_id,
              senderId: message.sender_id,
              receiverId: message.receiver_id,
              content: message.content,
              receivedAt: message.received_at,
              readAt: message.read_at,
              status: message.status,
            }))
          : [];
    }
  }

  return activeEmergencies;
}

async function getHospitals() {
  const hospitals = (
    await query(
      "SELECT hospital_id, name, address, contact_phone, latitude, longitude FROM hospitals",
    )
  ).rows;

  for (const hospital of hospitals) {
    hospital.id = hospital.hospital_id;
    delete hospital.hospital_id;
    hospital.contactPhone = hospital.contact_phone;
    delete hospital.contact_phone;
    hospital.location = {
      latitude: hospital.latitude,
      longitude: hospital.longitude,
    };
    delete hospital.latitude;
    delete hospital.longitude;
  }

  return hospitals;
}

/*
async function sendMessage(assignmentId, message) {
  const tracking = (
    await query(
      `INSERT INTO tracking (assignment_id, event, data)
     VALUES ($1, $2, $3)
     RETURNING *`,
      [assignmentId, "message", message],
    )
  ).rows[0];

  // Emit the message through the socket
  const io = getIO();
  io.to(`user:${message.to}`).emit("message", {
    trackingId: tracking.tracking_id,
    assignmentId: tracking.assignment_id,
    timestamp: tracking.timestamp,
    event: tracking.event,
    data: tracking.data,
  });

  return {
    id: tracking.tracking_id,
    assignmentId: tracking.assignment_id,
    timestamp: tracking.timestamp,
    event: tracking.event,
    data: tracking.data,
  };
}
  */

async function sendMessage(
  assignmentId,
  senderId,
  receiverId,
  content,
  sentAt,
) {
  const result = (
    await query(
      `INSERT INTO messages (assignment_id, sender_id, receiver_id, content, sent_at)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
      [assignmentId, senderId, receiverId, content, sentAt],
    )
  ).rows[0];

  const message = {
    id: result.message_id,
    assignmentId: result.assignment_id,
    senderId: result.sender_id,
    receiverId: result.receiver_id,
    content: result.content,
    sentAt: result.sent_at,
    receivedAt: result.received_at,
    readAt: result.read_at,
    status: result.status,
  };

  // Emit the message through the socket
  emitSafely(message.receiverId, "message", message, {
    onReceived: async (receiverId, response) => {
      emitSafely(message.senderId, "message.update", {
        ...message,
        receivedAt: response.receivedAt,
        status: "RECEIVED",
      });

      await query(
        `UPDATE messages SET received_at = $1, status = $2 WHERE message_id = $3`,
        [response.receivedAt, "RECEIVED", message.id],
      );
    },
    onTimeout: async () => {
      emitSafely(message.senderId, "message.update", {
        ...message,
        status: "FAILED",
      });

      await query(`UPDATE messages SET status = $1 WHERE message_id = $2`, [
        "FAILED",
        message.id,
      ]);
    },
  });

  return message;
}

const service = {
  getData,
  sendMessage,
};

export default service;

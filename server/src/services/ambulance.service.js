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

  const activeAssignment = {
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

  const messages = (
    await query(
      "SELECT message_id, assignment_id, sender_id, receiver_id, content, sent_at, received_at, read_at, status FROM messages WHERE assignment_id = $1 ORDER BY sent_at ASC;",
      [activeAssignment.id],
    )
  ).rows;
  activeAssignment.messages =
    messages.length > 0
      ? messages.map((message) => ({
          id: message.message_id,
          assignmentId: message.assignment_id,
          senderId: message.sender_id,
          receiverId: message.receiver_id,
          content: message.content,
          sentAt: message.sent_at,
          receivedAt: message.received_at,
          readAt: message.read_at,
          status: message.status,
        }))
      : [];

  return {
    activeAssignment,
  };
}

const service = {
  getData,
};

export default service;

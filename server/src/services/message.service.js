import { query } from "../config/database.config.js";
import emitSafely from "../sockets/utils/emitSafely.js";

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

  // Emit the message through the socket to the receiver
  emitSafely(message.receiverId, "message", message, {
    // Handle the response when the message is received
    onReceived: async (receiverId, response) => {
      emitSafely(message.senderId, "message.update", {
        id: message.id,
        assignmentId: message.assignmentId,
        receivedAt: response.receivedAt,
        status: "RECEIVED",
      });

      await query(
        `UPDATE messages SET received_at = $1, status = $2 WHERE message_id = $3`,
        [response.receivedAt, "RECEIVED", message.id],
      );
    },
    // Handle the case when the message is not received within the timeout
    onTimeout: async () => {
      emitSafely(message.senderId, "message.update", {
        id: message.id,
        assignmentId: message.assignmentId,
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
  sendMessage,
};

export default service;

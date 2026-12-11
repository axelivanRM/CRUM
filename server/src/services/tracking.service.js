import { query } from "../config/database.config.js";

async function newTracking({ assignmentId, event, content }) {
  const result = await query(
    `INSERT INTO tracking (assignment_id, event, content)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [assignmentId, event, content],
  );
  return result.rows[0];
}

const service = {
  newTracking,
};

export default service;

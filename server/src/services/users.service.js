import { query, withTransaction } from "../config/database.config.js";
import { applyHash } from "../utils/hash.js";

async function userExists(username) {
  const result = await query(
    "SELECT EXISTS (SELECT 1 FROM users WHERE username = $1);",
    [username],
  );

  return result.rows[0].exists;
}

async function registerAmbulance({
  username,
  password,
  licensePlates,
  ambulanceType,
  operationalBase,
}) {
  const hashedPassword = await applyHash(password);

  try {
    return await withTransaction(async (client) => {
      // Create the user account and retrieve its generated ID.
      const resultUser = await client.query(
        `INSERT INTO users (username, password, role)
    VALUES ($1, $2, 'AMBULANCE')
    RETURNING *`,
        [username, hashedPassword],
      );

      //get the user id
      const userId = resultUser.rows?.[0]?.user_id;

      // Stop if the user account was not created.
      if (!userId) {
        throw new Error("USER_INSERT_FAILED");
      }

      // Create an ambulance record linked to the newly created user.
      const resultAmbulances = await client.query(
        `INSERT INTO ambulances (ambulance_id, license_plate, ambulance_type, operational_base)
    VALUES ($1, $2, $3, $4)
    RETURNING ambulance_id, license_plate, ambulance_type, operational_base`,
        [userId, licensePlates, ambulanceType, operationalBase],
      );

      //get data ambulances
      const ambulance = resultAmbulances.rows?.[0];

      console.log("Ambulance created:", ambulance);

      if (!ambulance) {
        throw new Error("AMBULANCE_INSERT_FAILED");
      }
      return {
        success: true,
        user: {
          id: resultUser.rows?.[0]?.user_id,
          username: resultUser.rows?.[0]?.username,
          role: resultUser.rows?.[0]?.role,
        },
        ambulance: {
          id: ambulance.ambulance_id,
          licensePlate: ambulance.license_plate,
          ambulanceType: ambulance.ambulance_type,
          operationalBase: ambulance.operational_base,
        },
      };
    });
  } catch (error) {
    if (error.message === "USER_INSERT_FAILED") {
      return { success: false, message: "Insert user in database failed" };
    }

    if (error.message === "AMBULANCE_INSERT_FAILED") {
      return { success: false, message: "Insert ambulance in database failed" };
    }

    return {
      success: false,
      message: "Internal error in registerAmbulance function",
    };
  }
}

async function registerOperator({
  username,
  password,
  fullName,
  headquarters,
}) {
  const hashedPassword = await applyHash(password);

  try {
    return await withTransaction(async (client) => {
      // Create the user account and retrieve its generated ID.
      const resultUser = await client.query(
        `INSERT INTO users (username, password, role)
    VALUES ($1, $2, 'OPERATOR')
    RETURNING user_id`,
        [username, hashedPassword],
      );

      //get the user id
      const userId = resultUser.rows?.[0]?.user_id;

      // Stop if the user account was not created.
      if (!userId) {
        throw new Error("USER_INSERT_FAILED");
      }

      // Create an operator record linked to the newly created user.
      const resultOperator = await client.query(
        `INSERT INTO operators (operator_id, full_name, headquarters)
    VALUES ($1, $2, $3)
    RETURNING operator_id, full_name, headquarters`,
        [userId, fullName, headquarters],
      );

      const operator = resultOperator.rows?.[0];

      if (!operator) {
        throw new Error("OPERATOR_INSERT_FAILED");
      }
      return {
        success: true,
        username: username,
        operator: [operator],
      };
    });
  } catch (error) {
    if (error.message === "USER_INSERT_FAILED") {
      return { success: false, message: "Insert user  in data base failed" };
    }
    if (error.message === "OPERATOR_INSERT_FAILED") {
      return { success: false, message: "Insert operator in data base failed" };
    }
    return {
      success: false,
      message: "Internal error in registerOperator function",
    };
  }
}

async function registerAdmin({ username, password }) {
  const hashedPassword = await applyHash(password);

  try {
    // Create the user account and retrieve its generated ID.
    const resultUser = await query(
      `INSERT INTO users (username, password, role)
    VALUES ($1, $2, 'ADMIN')
    RETURNING user_id`,
      [username, hashedPassword],
    );

    const admin = resultUser.rows?.[0];

    if (!admin) {
      throw new Error("ADMIN_INSERT_FAILED");
    }

    return {
      success: true,
      username: username,
      admin: [admin],
    };
  } catch (error) {
    if (error.message === "ADMIN_INSERT_FAILED") {
      return { success: false, message: "Insert admin in data base failed" };
    }
  }
}

async function getUsers({ idUser, role, search } = {}) {
  const conditions = [];
  const values = [];
  let idx = 1;

  if (idUser) {
    conditions.push(`u.user_id = $${idx++}`);
    values.push(idUser);
  }

  if (role) {
    conditions.push(`u.role = $${idx++}`);
    values.push(role);
  }

  if (search) {
    // Busca el mismo texto en username, full_name o license_plate
    conditions.push(`(
      u.username ILIKE $${idx}
      OR o.full_name ILIKE $${idx}
      OR a.license_plate ILIKE $${idx}
    )`);
    values.push(`%${search}%`);
    idx++;
  }

  const where =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const text = `
    SELECT
      u.user_id,
      u.username,
      u.role,
      u.totp_enabled,
      u.created_at,
      a.license_plate,
      a.ambulance_type,
      a.operational_base,
      o.full_name,
      o.headquarters
    FROM users u
    LEFT JOIN ambulances a ON a.ambulance_id = u.user_id
    LEFT JOIN operators o ON o.operator_id = u.user_id
    ${where}
    ORDER BY u.user_id ASC
  `;

  try {
    const result = await query(text, values);
    return { success: true, users: result.rows };
  } catch (error) {
    console.error("getUsers error:", error);
    return { success: false, message: "Error fetching users" };
  }
}

async function deleteUser(userId) {
  console.log(userId);
  const text = `DELETE FROM users WHERE user_id = $1 RETURNING user_id, username, role`;
  const params = [userId];

  try {
    const result = await query(text, params);
    return { success: true, user: result.rows };
  } catch (error) {
    console.error("deleteUser error:", error);
    return { success: false, message: "Error delete user" };
  }
}


async function updateUser(id, data) {
  try {
    return await withTransaction(async (client) => {

      const userFields = [];
      const userValues = [];
      let idx = 1;

      if (data.username) {
        userFields.push(`username = $${idx++}`);
        userValues.push(data.username);
      }
      if (data.password) {
        const hashed = await applyHash(data.password);
        userFields.push(`password = $${idx++}`);
        userValues.push(hashed);
      }

      if (userFields.length > 0) {
        userValues.push(id);
        await client.query(
          `UPDATE users SET ${userFields.join(", ")} WHERE user_id = $${idx}`,
          userValues,
        );
      }

      // 2. Actualizar tabla ambulances (si aplica)
      const ambulanceFields = [];
      const ambulanceValues = [];
      let ambulanceidx = 1;
      if (data.license_plate) {
        ambulanceFields.push(`license_plate = $${ambulanceidx++}`);
        ambulanceValues.push(data.license_plate);
      }
      if (data.ambulance_type) {
        ambulanceFields.push(`ambulance_type = $${ambulanceidx++}`);
        ambulanceValues.push(data.ambulance_type);
      }
      if (data.operational_base) {
        ambulanceFields.push(`operational_base = $${ambulanceidx++}`);
        ambulanceValues.push(data.operational_base);
      }
      if (ambulanceFields.length > 0) {
        ambulanceValues.push(id);
        await client.query(
          `UPDATE ambulances SET ${ambulanceFields.join(", ")} WHERE ambulance_id = $${ambulanceidx}`,
          ambulanceValues,
        );
      }

      // 3. Actualizar tabla operators (si aplica)
      const operatorFields = [];
      const operatorValues = [];
      let operatoridx = 1;
      if (data.full_name) {
        operatorFields.push(`full_name = $${operatoridx++}`);
        operatorValues.push(data.full_name);
      }
      if (data.headquarters) {
        operatorFields.push(`headquarters = $${operatoridx++}`);
        operatorValues.push(data.headquarters);
      }
      if (operatorFields.length > 0) {
        operatorValues.push(id);
        await client.query(
          `UPDATE operators SET ${operatorFields.join(", ")} WHERE operator_id = $${operatoridx}`,
          operatorValues,
        );
      }

      // 4. Devolver usuario actualizado
      const updated = await client.query(
        `SELECT user_id, username, role FROM users WHERE user_id = $1`,
        [id],
      );
      return { success: true, user: updated.rows[0] };
    });
  } catch (error) {
    console.error("updateUser error:", error);
    return { success: false, message: "Error updating user" };
  }
}



const service = {
  userExists,
  registerOperator,
  registerAmbulance,
  registerAdmin,
  getUsers,
  deleteUser,
  updateUser
};


export default service;

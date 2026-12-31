import { query } from "../config/database.config.js";
import crypto from "crypto";
import { verifyHash } from "../utils/hash.js";

async function login({ username, password }) {

  //validate user and password in the database
  const textQueryUsers = `SELECT user_id, username, password, role FROM users
                            WHERE username = $1`;
  const paramsQueryUsers = [username];
  const resultQueryUsers = await query(textQueryUsers, paramsQueryUsers);
  // If the user is not found or the password is invalid, throw an error
  if (resultQueryUsers.rows.length === 0) {
     return false;
  }

  //verify the password using the verify function from hash.js
  const isValidPassword = await verifyHash(
    resultQueryUsers.rows[0].password,
    password,
  );
  
  if (!isValidPassword) {
    return false;
  }

  //if the user is found, generate a token and store it in the sessions table
  const token = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const expiresAt = new Date(Date.now() + 25 * 24 * 60 * 60 * 1000); // 8 hours from now
  console.log('modificar hora de expiracion de token');

  const textQuerySessions = `INSERT INTO sessions (user_id, token, expires_at)
                                   VALUES ($1, $2, $3)`;
  const paramsQuerySessions = [
    resultQueryUsers.rows[0].user_id,
    hashedToken,
    expiresAt,
  ];

  await query(textQuerySessions, paramsQuerySessions);

  let details = {};
  if(resultQueryUsers.rows[0].role == "AMBULANCE"){
    const detailsQuery = await query(`SELECT license_plate, ambulance_type, operational_base
                                     FROM ambulances WHERE ambulance_id=$1`
                                     , [resultQueryUsers.rows[0].user_id]);

    details = detailsQuery.rows[0] ?? {};
  }else if(resultQueryUsers.rows[0].role == "OPERATOR"){
    const detailsQuery = await query(`SELECT full_name, headquarters 
                                      FROM operators WHERE operator_id=$1`
                                      , [resultQueryUsers.rows[0].user_id])
    details = detailsQuery.rows[0] ?? {};
  }

  return {
    user: {
      id: resultQueryUsers.rows[0].user_id,
      username: resultQueryUsers.rows[0].username,
      role: resultQueryUsers.rows[0].role,
      details
    },
    session: { token, expiresAt },
  };
}

async function validateToken(token) {
  //hash the token
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  //recover the token of the database
  const textQuery = `SELECT users.user_id, users.username, users.role, sessions.expires_at FROM sessions 
                             JOIN users ON users.user_id = sessions.user_id
                             WHERE token = $1 AND expires_at > NOW()`;
  const paramsQuery = [hashedToken];
  const resultQuery = await query(textQuery, paramsQuery);

  //check if the token is valid
  if (resultQuery.rows.length === 0) {
    return false;
  }

  let details = {};
  if(resultQuery.rows[0].role == "AMBULANCE"){
    const detailsQuery = await query(`SELECT license_plate, ambulance_type, operational_base
                                     FROM ambulances WHERE ambulance_id=$1`
                                     , [resultQuery.rows[0].user_id]);

    details = detailsQuery.rows[0] ?? {};
  }else if(resultQuery.rows[0].role == "OPERATOR"){
    const detailsQuery = await query(`SELECT full_name, headquarters 
                                      FROM operators WHERE operator_id=$1`
                                      , [resultQuery.rows[0].user_id])
    details = detailsQuery.rows[0] ?? {};
  }


  return {
    user: {
      id: resultQuery.rows[0].user_id,
      username: resultQuery.rows[0].username,
      role: resultQuery.rows[0].role,
      details
    },
    session: {
      token,
      expiresAt: resultQuery.rows[0].expires_at,
    },
  };
}

export async function logout(token){
  const expiresAt = new Date();
  const tokenHashed = crypto.createHash("sha256").update(token).digest("hex")
  const result = await query(`UPDATE sessions SET expires_at = $1 WHERE token = $2`, [expiresAt, tokenHashed]);
  return result.rows[0];
}

const service = { login, validateToken, logout };

export default service;

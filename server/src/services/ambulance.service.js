import {query} from "../config/database.config.js";

async function findAmbulance(ambulanceId) {
    const textQuery = `SELECT * FROM ambulances WHERE ambulance_id = $1`;
    const resultQuery = await query(textQuery, [ambulanceId]);
    if (resultQuery.rows[0].lenght === 0) {
      return null;
    }
    return resultQuery.rows[0];
}

const service = {
  findAmbulance,
};

export default service;
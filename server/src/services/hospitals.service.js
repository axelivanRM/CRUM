import { query } from "../config/database.config.js";
import geoCode from "../utils/geocode.js";

async function getHospitals(search) {
  const conditions = [];
  const values = [];
  let idx = 1;

  if (search) {
    conditions.push(`(
      name ILIKE $${idx}
      OR contact_phone ILIKE $${idx}
      OR address ILIKE $${idx}
    )`);
    values.push(`%${search}%`);
    idx++;
  }

  const where =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const hospitals = (
    await query(
      `SELECT hospital_id AS id, name, contact_phone, latitude, longitude, address
       FROM hospitals
       ${where}`,
      values,
    )
  ).rows;

  for (const hospital of hospitals) {
    if (
      !hospital.adress &&
      hospital.latitude != null &&
      hospital.longitude != null
    ) {
      try {
        const address = await geoCode.reverseGeocode(
          hospital.latitude,
          hospital.longitude,
        );
        if (address) {
          await query(
            `UPDATE hospitals SET address = $1 WHERE hospital_id = $2`,
            [address, hospital.id],
          );
        }
        hospital.address = address;
      } catch (error) {
        console.error(
          `Error geocodificando hospital ${hospital.id}:`,
          error.message,
        );
      }
    }
  }

  return hospitals.map((hospital) => ({
    id: hospital.id,
    name: hospital.name,
    contactPhone: hospital.contact_phone,
    address: hospital.address || null,
    location: {
      latitude: hospital.latitude,
      longitude: hospital.longitude,
    },
  }));
}

async function updateHospital(id, data) {
  const fields = [];
  const values = [];
  let idx = 1;

  try {
    if (data.name) {
      fields.push(`name = $${idx++}`);
      values.push(data.name);
    }

    if (data.contact_phone) {
      fields.push(`contact_phone = $${idx++}`);
      values.push(data.contact_phone);
    }

    // Coordenadas: el admin las edita, nosotros recalculamos address
    if (data.latitude != null && data.longitude != null) {
      fields.push(`latitude = $${idx++}`);
      values.push(data.latitude);

      fields.push(`longitude = $${idx++}`);
      values.push(data.longitude);

      const address = await geoCode.reverseGeocode(
        data.latitude,
        data.longitude,
      );

      if (address) {
        fields.push(`address = $${idx++}`);
        values.push(address);
      }
    }

    if (fields.length === 0) {
      return { success: false, message: "No hay campos para actualizar" };
    }

    values.push(id);

    await query(
      `UPDATE hospitals SET ${fields.join(", ")} WHERE hospital_id = $${idx}`,
      values,
    );

    return { success: true };
  } catch (error) {
    console.error("updateHospital error:", error);
    return { success: false, message: "Error updating hospital" };
  }
}

async function registerHospital({ name, contact_phone, latitude, longitude }) {
  try {
    const address = await geoCode.reverseGeocode(latitude, longitude);
    const result = await query(
      `INSERT INTO hospitals (name, contact_phone, latitude, longitude, address)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING hospital_id AS id, name, contact_phone, latitude, longitude, address, created_at`,
      [name, contact_phone || null, latitude, longitude, address || null],
    );

    return { success: true, hospital: result.rows[0] };
  } catch (error) {
    console.error("registerHospital error:", error);
    return { success: false, message: "Error registering hospital" };
  }
}

async function deleteHospital(idHospital) {
  try {
    const result = await query(
      "DELETE FROM hospitals WHERE hospital_id = $1 RETURNING hospital_id AS id, name",
      [idHospital],
    );

    if (result.rows.length === 0) {
      return { success: false, message: "Hospital not found" };
    }

    return { success: true, hospital: result.rows[0] };
  } catch (error) {
    console.error("deleteHospital error:", error);
    return { success: false, message: "Error deleting hospital" };
  }
}

const service = {
  getHospitals,
  updateHospital,
  deleteHospital,
  registerHospital,
};

export default service;

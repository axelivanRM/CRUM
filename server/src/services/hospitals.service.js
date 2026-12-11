import { query } from "../config/database.config.js";

async function getHospitals() {
  const hospitals = (
    await query(
      "SELECT hospital_id AS id, name, contact_phone, latitude, longitude FROM hospitals",
    )
  ).rows;

  return hospitals.map((hospital) => ({
    id: hospital.id,
    name: hospital.name,
    address: hospital.address,
    contactPhone: hospital.contact_phone,
    location: {
      latitude: hospital.latitude,
      longitude: hospital.longitude,
    },
  }));
}

const service = {
  getHospitals,
};

export default service;

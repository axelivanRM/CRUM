import service from "../services/hospitals.service.js";

async function getHospitals(req, res) {
  const hospitals = await service.getHospitals();
  res.status(200).json(hospitals);
}

const controller = {
  getHospitals,
};

export default controller;

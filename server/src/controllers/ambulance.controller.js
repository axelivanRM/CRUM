import service from "../services/ambulance.service.js";

async function getAmbulanceById(req, res) {
  const ambulanceId = parseInt(req.params.ambulanceId);
  const data = await service.findAmbulance(ambulanceId);

  if (!data) {
    return res.status(404).json({
      success: false,
      message: `No se encontró ninguna ambulancia con el id ${ambulanceId}`,
      error: "NOT_FOUND",
    });
  }

  res.status(200).json({
    success: true,
    message: "La ambulancia se obtuvo con exito",
    data: {
      id: data.ambulance_id,
      licensePlate: data.license_plate,
      ambulanceType: data.ambulance_type,
      operationalBase: data.operational_base,
      status: data.status,
    },
  });
}

const controller = {
  getAmbulanceById,
};

export default controller;

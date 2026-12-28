import service from "../services/ambulance.service.js";

async function getData(req, res) {
  console.log('🟢 [Controller getData] req.user:', req.user);

  const response = await service.getData(req.user.id);

  console.log('🟢 [Controller getData] service.getData devolvió:', response);
  
  const payload = {
    success: true,
    message: "Datos obtenidos correctamente",
    data: response,
  };

  console.log('🟢 [Controller getData] payload a enviar:', JSON.stringify(payload));

  return res.status(200).json({
    success: true,
    message: "Datos obtenidos correctamente",
    data: response,
  });
}

const controller = {
  getData,
};

export default controller;

import service from "../services/operators.service.js";

async function getData(req, res) {
  const response = await service.getData(req.user.id);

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

import service from "../services/hospitals.service.js";

async function getHospitals(req, res) {
  const {search} = req.query;
  const result = await service.getHospitals(search);

    if (!result) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error in get hospitals",
    });
  }

  res.status(200).json({ success: true, data: result });
}

async function update(req, res){
  const result = await service.updateHospital(req.params.id, req.body);

  if (!result?.success) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error in hospital update",
    });
  }

  return res.status(200).json({
    success: true,
  });
}

async function register(req, res){

  const result = await service.registerHospital(req.body);

  if (!result?.success) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error in hospital register",
    });
  }

  return res.status(200).json({
    success: true,
  });
}

async function remove(req, res) {

  const result = await service.deleteHospital(req.params.id);

  if (!result?.success) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error deleting hospital",
    });
  }

  return res.status(200).json({ success: true, data: result.hospital });
}


const controller = {
  getHospitals,
  update,
  register,
  remove
};

export default controller;

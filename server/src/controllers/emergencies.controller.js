import service from "../services/emergencies.service.js";

// Create a new emergency
async function newEmergency(req, res) {
  const duplicates = await service.findDuplicateEmergency(req.body);

  if (duplicates && !req.body.ignoreDuplicates) {
    return res.status(409).json({
      success: false,
      message: "La emergencia podría estar duplicada",
      error: { duplicates },
    });
  }

  const data = await service.newEmergency({
    operatorId: req.user.id,
    ...req.body,
  });

  return res.status(201).json({
    success: true,
    message: "Emergencia creada exitosamente",
    data,
  });
}

async function getEmergencies(req, res) {
  const { search } = req.query;
  const result = await service.getEmergencies(search);

  if (!result) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error in get emergencies",
    });
  }

  return res.status(200).json(result);
}

const controller = { newEmergency, getEmergencies };

export default controller;

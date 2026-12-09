import service from "../services/tracking.service.js";

async function newTracking(req, res) {
  const { assignmentId, event, content } = req.body;
  const tracking = await service.newTracking({
    assignmentId,
    event,
    content,
  });
  res.status(201).json(tracking);
}

const controller = {
  newTracking,
};

export default controller;

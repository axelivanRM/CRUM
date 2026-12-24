import service from "../services/assignments.service.js";

async function getAssignments(req, res) {
  const { search } = req.query;
  const result = await service.getAssignments(search);

  if(!result){
    res.status(500).json({
        success: false,
        message: result?.message || "Error in get assignments",
    });
  }

  return res.status(200).json({success: true, data:result});

}

const controller = {getAssignments}

export default controller;

import service from "../services/users.service.js";

async function register(req, res) {
  const data = req.body;
  let result;

  switch (req.params.role) {
    case "ambulance":
      result = await service.registerAmbulance(data);
      break;
    case "operator":
      result = await service.registerOperator(data);
      break;
    case "admin":
      result = await service.registerAdmin(data);
      break;
    default:
      return res.status(400).json({
        success: false,
        message: "Invalid role",
      });
  }

  if (!result?.success) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error registering the user",
      error: {
        code: "Error in users services",
        details: [{ field: data }],
      },
    });
  }

  return res.status(201).json({
    success: true,
    message: "User successfully registered",
    data: {
      result,
    },
  });
}

async function getUsersList(req, res) {
  const { id, role, search } = req.query;

  const result = await service.getUsers({
    idUser: id ? Number(id) : undefined,
    role: role || undefined,
    search: search || undefined,
  });

  if (!result?.success) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error in users list",
    });
  }

  return res.status(200).json({
    success: true,
    data: result.users,
  });
}

async function remove(req, res){

  const result = await service.deleteUser(req.params.id);

  if (!result?.success) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error in user delete",
    });
  }

  return res.status(200).json({
    success: true,
    data: result.user,
  });
}

async function update(req, res){

  
  console.log("controller", req.params.id, req.body );

  const result = await service.updateUser(req.params.id, req.body);

  if (!result?.success) {
    return res.status(500).json({
      success: false,
      message: result?.message || "Error in user update",
    });
  }

  return res.status(200).json({
    success: true,
    message: "User updated successfully",
    data: result.user,
  });
}
const controller = { register, getUsersList, remove, update };


export default controller;

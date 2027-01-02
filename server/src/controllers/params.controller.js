import service from "../services/params.service.js";

async function getParams(req, res) {
  try {
    const params = service.getParams();

    if (!params) {
      return res.status(500).json({
        success: false,
        message: "No se pudieron obtener los parámetros.",
      });
    }

    return res.status(200).json({
      success: true,
      data: params,
    });
  } catch (error) {
    console.error("getParams error:", error);
    return res.status(500).json({
      success: false,
      message: "No se pudieron obtener los parámetros.",
    });
  }
}

async function updateParams(req, res) {
  try {
    const updated = await service.setParams(req.body);

    if (!updated) {
      return res.status(500).json({
        success: false,
        message: "No se pudieron actualizar los parámetros.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Parámetros actualizados correctamente.",
      data: updated,
    });
  } catch (error) {
    console.error("updateParams error:", error);
    return res.status(500).json({
      success: false,
      message: "No se pudieron actualizar los parámetros.",
    });
  }
}

const controller = { getParams, updateParams };
export default controller;
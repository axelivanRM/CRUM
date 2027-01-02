import params, { updateParams } from "../config/params.config.js";

export function getParams() {
  return { ...params }; // copia para no exponer referencia mutable
}

export async function setParams(newParams) {
  await updateParams(newParams);
  return { ...params };
}

const service = { getParams, setParams };
export default service;
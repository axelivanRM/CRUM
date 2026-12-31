import client from "./client";
import { OperatorData } from "@/types";

async function getOperatorData(): Promise<OperatorData> {
  const response = await client.request<OperatorData>("GET", "/operator/data");

  if (!response.success || !response.data) {
    throw new Error(response.message);
  }

  return response.data;
}

const api = {
  getOperatorData,
};

export default api;

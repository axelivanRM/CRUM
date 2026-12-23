import { ApiResponse } from "@/types";

async function post(endpoint: string, data: Object): Promise<ApiResponse> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    return {
      success: false,
      message: "Error de conexión con el servidor",
    };
  }

  const responseData = await response.json();

  return responseData;
}

const client = {
  post,
};

export default client;

import { ApiResponse } from "@/types";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

async function request<T = unknown>(
  method: HttpMethod,
  path: string,
  body?: object,
): Promise<ApiResponse<T>> {
  const errorResponse: ApiResponse<T> = {
    success: false,
    message: "Error de conexión con el servidor",
  };

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
      method,
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) return errorResponse;

    return await response.json();
  } catch {
    return errorResponse;
  }
}

const client = {
  request,
};

export default client;

export async function fetchUpdateParam(
  key: string,
  value: any,
): Promise<{ success: boolean; message?: string; details?: any[] }> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/params`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ [key]: value }),
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("Error actualizando parámetro:", json?.error?.details || json?.message);
    return {
      success: false,
      message: json?.message || "Error al actualizar parámetro",
      details: json?.error?.details || [],
    };
  }

  return { success: true, details: json.data };
}
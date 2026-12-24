export async function fetchDeleteHospital(id: number) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/hospitals/${id}`,
    { method: "DELETE", credentials: "include" },
  );

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    return {
      success: false,
      message: json?.message || "Error al eliminar hospital",
    };
  }

  return { success: true, data: json };
}
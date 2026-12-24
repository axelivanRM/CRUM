export async function fetchUpdateHospital(
  idHospital: number,
  values: Record<string, any>,
) {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/hospitals/${idHospital}`;
  const response = await fetch(url, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  console.log(values);
  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error(
      "Error actualizando hospital:",
      json?.error?.details || json?.message,
    );
      console.log(json?.error?.details);
    return {
      success: false,
      message: json?.message || "Error al actualizar hospital",
      details: json?.error?.details || [],
    };
  }

  return {success: true, data: json}
}

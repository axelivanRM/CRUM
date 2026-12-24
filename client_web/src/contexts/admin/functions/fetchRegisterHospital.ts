export async function fetchRegisterHospital(values: Record<string, any>) {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/hospitals`;

  const response = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("Error registrando hospital:", json?.error?.details || json?.message);
    return {
      success: false,
      message: json?.message || "Error al registrar hospital",
      details: json?.error?.details || [],
    };
  }

  return { success: true, data: json };
}
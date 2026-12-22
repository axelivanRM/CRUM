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
    // Si Zod devolvió details, los mostramos
    const details = json?.error?.details;
    const message =
      details?.length
        ? details.map((d: any) => `${d.field}: ${d.message}`).join("\n")
        : json?.message || "Error al registrar hospital";
    throw new Error(message);
  }

  return json;
}
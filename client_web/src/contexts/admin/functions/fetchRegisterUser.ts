export async function fetchRegisterUser(
  role: "OPERATOR" | "AMBULANCE",
  values: Record<string, any>,
) {

    const url = `${process.env.NEXT_PUBLIC_API_URL}/users/register/${role.toLowerCase()}`;

    const response = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("Error registrando usuario:", json?.error?.details || json?.message);
    return {
      success: false,
      message: json?.message || "Error al registrar usuario",
      details: json?.error?.details || [],
    };
  }

  return { success: true, data: json };
}

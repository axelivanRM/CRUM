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

    if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.log(errorData.message || "Error al registrar usuario");
  }

  return await response.json();
}

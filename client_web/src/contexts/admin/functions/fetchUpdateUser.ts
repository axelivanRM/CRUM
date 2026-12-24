export async function fetchUpdateUser(
  idUser: number,
  values: Record<string, any>,
) {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/users/${idUser}`;
  const response = await fetch(url, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error(
      "Error actualizando usuario:",
      json?.error?.details || json?.message,
    );
    return {
      success: false,
      message: json?.message || "Error al actualizar usuario",
      details: json?.error?.details || [],
    };
  }

  return { success: true, data: json };
}

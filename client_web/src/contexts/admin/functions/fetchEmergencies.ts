
export async function fetchEmergencies(search?: string) {
  const query = new URLSearchParams();
  if (search) query.set("search", search);
  const url = `${process.env.NEXT_PUBLIC_API_URL}/emergencies${query.toString() ? `?${query.toString()}` : ""}`;

  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
  })

  if (!response.ok) {
    console.log("Error al obtener emergencias");
  }

  const json = await response.json();
  console.log("RESPUESTA COMPLETA /emergencies:", json);
  return json.data;
}

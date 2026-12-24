
export async function fetchAssignments(search?: string) {
  const query = new URLSearchParams();
  if (search) query.set("search", search);
  const url = `${process.env.NEXT_PUBLIC_API_URL}/assignmets${query.toString() ? `?${query.toString()}` : ""}`;

  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
  })

  if (!response.ok) {
    console.log("Error al obtener asignaciones");
  }

  const json = await response.json();
  console.log("RESPUESTA COMPLETA /asignaciones:", json);
  return json.data;
}

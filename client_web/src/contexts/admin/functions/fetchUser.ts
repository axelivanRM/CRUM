export async function fetchUsers(params: { role?: string; search?: string }) {
  const query = new URLSearchParams();
  if (params.role) query.set("role", params.role);
  if (params.search) query.set("search", params.search);

  const url = `${process.env.NEXT_PUBLIC_API_URL}/users${query.toString() ? `?${query.toString()}` : ""}`;

  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    console.log("Error al obtener usuarios");
  }

  const json = await response.json();
  return json.data;
}
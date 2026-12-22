export async function fetchDeleteUser(userId: number) {
    console.log("si llego");
  const url = `${process.env.NEXT_PUBLIC_API_URL}/users/${userId}`;
  const response = await fetch(url, {
    method: "DELETE",
    credentials: "include",
  });
    if (!response.ok) {
    console.log("Error al eliminar el usuario");
  }
  return await response.json();
}

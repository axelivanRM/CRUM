
export async function fetchUpdateUser(idUser: number, values: Record<string, any>) {

    const url = `${process.env.NEXT_PUBLIC_API_URL}/users/${idUser}`;
    const response = (
        await fetch(url,{
            method: "PUT",
            credentials: "include",
            headers:{
               "Content-Type": "application/json"
            },
            body: JSON.stringify(values)
        })
    );

    if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.log(errorData.message || "Error al actualizar el usuario");
  }
  return await response.json(); 
}
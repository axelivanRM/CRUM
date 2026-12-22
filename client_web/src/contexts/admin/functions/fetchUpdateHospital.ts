
export async function fetchUpdateHospital(idHospital: number, values: Record<string, any>) {

    const url = `${process.env.NEXT_PUBLIC_API_URL}/hospitals/${idHospital}`;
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

    console.log(values);
    if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.log(errorData.message || "Error al actualizar el hospital");
  }
  return await response.json(); 
}
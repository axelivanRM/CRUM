
export async function fetchParams(): Promise<Record<string, string>>{

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/params`, {
    method: "GET",
    credentials: "include",
    });

    if (!response.ok) {
    console.error("Error al obtener parámetros");
    return {};
   }

   const json = await response.json();
   return json.data ?? {};
}
import { Emergencie } from "@/types";

export async function fetchEmergencies(
  setEmergencies: React.Dispatch<React.SetStateAction<Emergencie[]>>,
) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/operator/data`,
      {
        method: "GET",
        credentials: "include",
      },
    );
    
    if (!response.ok) {
      console.error("Error al obtener las emergencias");
    }

    const { data } = await response.json();
    setEmergencies(data);
    console.log(data);
  } catch (error) {
    console.error("Error al obtener las emergencias:", error);
  }
}

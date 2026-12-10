import { Hospital } from "@/types";

export async function fetchHospitals(
  setHospitals: React.Dispatch<React.SetStateAction<Hospital[]>>,
) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/hospitals`,
      {
        method: "GET",
        credentials: "include",
      },
    );

    if (!response.ok) {
      console.error("Error al obtener los hospitales");
    }

    const data = await response.json();
    setHospitals(data);
  } catch (error) {
    console.error("Error al obtener los hospitales:", error);
  }
}

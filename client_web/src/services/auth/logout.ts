export async function logout(
  setUser: (user: null) => void,
): Promise<{ success: boolean; message?: string }> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });

    console.log("LOGOUT -> status:", response.status);

    if (!response.ok) {
      const json = await response.json().catch(() => ({}));
      return {
        success: false,
        message: json?.message || "No se pudo cerrar la sesión",
      };
    }

    setUser(null); // only update the user state if the logout was successful
    return { success: true };
  } catch (error) {
    console.error("Error en logout:", error);
    return {
      success: false,
      message: "Error de conexión al cerrar sesión",
    };
  }
}
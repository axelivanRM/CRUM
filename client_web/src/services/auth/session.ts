import "server-only";

import { cookies } from "next/headers";

// System roles
export type UserRole = "ADMIN" | "OPERATOR";

// Information about the authenticated user
export interface SessionUser {
  id: number;
  username: string;
  role: UserRole;
}

export interface Session {
  user: SessionUser;
  token: string;
}

// Respuesta esperada de la API
interface VerifyResponse {
  success: boolean;
  message: string;
  data: {
    user: SessionUser;
    session: Session;
  };
}

// Validar sesión del usuario
export async function verifySession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();

  // Obtener JWT de las cookies
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  try {
    // Solicitar validación al backend
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/verify-token`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    );

    // Token inválido, expirado o sesión no autorizada
    if (!response.ok) {
      return null;
    }

    const data: VerifyResponse = await response.json();

    if (!data.success) {
      return null;
    }

    return data.data.user;
  } catch (error) {
    console.error("Error al verificar la sesión:", error);

    return null;
  }
}

import { verifySession } from "@/services/auth/session";
import { AuthContextProvider } from "@/contexts/auth/AuthContext";
import AuthView from "@/screens/AuthView";

// Wait for the session verification before rendering the page
export const instant = false;

export default async function Home() {
  const user = await verifySession();

  return (
    <AuthContextProvider initialUser={user}>
      <AuthView />
    </AuthContextProvider>
  );
}

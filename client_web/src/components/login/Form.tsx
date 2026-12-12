import { useState } from "react";
import { useAuth } from "@/contexts/auth/AuthContext";
import Button from "../ui/buttons/Button";
import Card from "../ui/cards/Card";
import Label from "../ui/inputs/Label";
import PasswordInput from "../ui/inputs/PasswordInput";
import TextInput from "../ui/inputs/TextInput";

export default function Form() {
  const { setUser } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    console.log('si llego a form');
    console.log(`${process.env.NEXT_PUBLIC_API_URL}`)

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        },
      );

      const { success, message, data } = await response.json();
      if (!success) {
        return console.error("Error en el login:", message);
      }

      setUser(data.user);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error desconocido";
      console.error("Error en el login:", message);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <Label>Usuario</Label>
        <TextInput onChange={(e) => setUsername(e.target.value)} />
        <Label>Contraseña</Label>
        <PasswordInput onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit">Iniciar sesión</Button>
      </form>
    </Card>
  );
}

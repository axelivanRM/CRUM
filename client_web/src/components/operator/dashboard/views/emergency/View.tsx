"use client";

import Panel from "@/components/ui/columns/Panel";
import Chat from "./panels/Chat";
import Columns from "@/components/ui/columns/Columns";
import Ambulances from "./panels/Ambulances";
import { useAuth } from "@/contexts/auth/AuthContext";

export default function View() {
  const { user } = useAuth();
  return (
    <Columns>
      <Panel position={1} title={"Emergencias"}>
        <Ambulances />
      </Panel>
      <Panel position={2} title={"Mensajes"}>
        <Chat />
      </Panel>
    </Columns>
  );
}

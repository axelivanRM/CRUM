import Panel from "@/components/ui/columns/Panel";
import Chat from "./panels/Chat";
import Columns from "@/components/ui/columns/Columns";
import Ambulances from "./panels/Ambulances";

export default function View() {
  return (
    <Columns>
      <Panel position={1} title={"Emergencias"}>
        <Ambulances />
      </Panel>
      <Panel position={2} title={"Mensajes"}>
        <Chat id={1} />
      </Panel>
    </Columns>
  );
}

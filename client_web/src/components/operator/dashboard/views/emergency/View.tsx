import Panel from "@/components/ui/columns/Panel";
import Chat from "./panels/Chat";
import Columns from "@/components/ui/columns/Columns";

export default function View() {
  return (
    <Columns>
      <Panel position={1} title={"Mensajes"}>
        <Chat id={1} />
      </Panel>
    </Columns>
  );
}

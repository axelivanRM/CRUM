import Panel from "@/components/ui/columns/Panel";
import NewEmergency from "./panels/NewEmergency";
import Columns from "@/components/ui/columns/Columns";

export default function View() {
  return (
    <Columns>
      <Panel position={1} title={"Nueva emergencia"}>
        <NewEmergency />
      </Panel>
    </Columns>
  );
}

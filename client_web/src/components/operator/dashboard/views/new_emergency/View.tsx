import Panel from "@/components/ui/columns/Panel";
import NewEmergency from "./panels/NewEmergency";
import Columns from "@/components/ui/columns/Columns";
import GoogleMap from "@/components/ui/maps/GoogleMap";

export default function View() {
  return (
    <Columns>
      <Panel title={"Nueva emergencia"}>
        <NewEmergency />
      </Panel>
      <Panel title={"Nueva emergencia"}>
        <NewEmergency />
      </Panel>
      <GoogleMap />
    </Columns>
  );
}

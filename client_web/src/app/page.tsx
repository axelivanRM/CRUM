import Chat from "@/components/operator/Chat";
import Dashboard from "@/components/operator/dashboard/Dashboard";
import Button from "@/components/ui/buttons/Button";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import Card from "@/components/ui/cards/Card";
import Columns from "@/components/ui/columns/Columns";
import Panel from "@/components/ui/columns/Panel";
import Label from "@/components/ui/inputs/Label";
import QuantityInput from "@/components/ui/inputs/QuantityInput";
import SearchInput from "@/components/ui/inputs/SearchInput";
import TextInput from "@/components/ui/inputs/TextInput";
import GoogleMap from "@/components/ui/maps/GoogleMap";
import Selector, { Option } from "@/components/ui/selectors/Selector";
import Sidebar from "@/components/ui/sidebar/Sidebar";
import OperatorLayout from "@/layouts/operator/OperatorLayout";
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  const emergencyTypes: Option[] = [
    {
      value: "3",
      text: "Prioridad alta",
    },
    {
      value: "2",
      text: "Prioridad media",
    },
    {
      value: "1",
      text: "Prioridad baja",
    },
  ];
  return (
    <OperatorLayout>
      <Sidebar>
        <SidebarButton isSelected icon={faCirclePlus}>
          Nueva emergencia
        </SidebarButton>
      </Sidebar>
      {/*
        <Table />
      */}
      {/*
        <Columns>
          <Panel position={1} title="Mensajes">
            <Chat id={1} />
          </Panel>
          <Panel position={2} title={"Nueva emergencia"}>
            <Card>
              <Label>Ubicación</Label>
              <SearchInput />
            </Card>
            <Card>
              <Label>Descripción</Label>
              <TextInput />
            </Card>
            <Card>
              <Label>Tipo de emergencia</Label>
              <Selector options={emergencyTypes} />
            </Card>
            <Card>
              <Label>Ambulancias requeridas</Label>
              <QuantityInput text="De traslado" />
              <QuantityInput text="Urgencias básicas" />
              <QuantityInput text="Urgencias avanzadas" />
              <QuantityInput text="Cuidados intensivos" />
            </Card>
            <Button>Confirmar emergencia</Button>
          </Panel>
        </Columns>
        */}
      {<Dashboard />}
    </OperatorLayout>
  );
}

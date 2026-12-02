import Button from "@/components/ui/buttons/Button";
import Card from "@/components/ui/cards/Card";
import Columns from "@/components/ui/columns/Columns";
import Panel from "@/components/ui/columns/Panel";
import Label from "@/components/ui/inputs/Label";
import QuantityInput from "@/components/ui/inputs/QuantityInput";
import SearchInput from "@/components/ui/inputs/SearchInput";
import TextInput from "@/components/ui/inputs/TextInput";
import Selector, { Option } from "@/components/ui/selectors/Selector";
import Chat from "@/components/operator/Chat";
import styles from "./Dashboard.module.css";
import GoogleMap from "@/components/ui/maps/GoogleMap";

export default function Dashboard() {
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
    <div className={styles.dashboard}>
      <div className={styles.columns}>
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
      </div>
      <div className={styles.map}>
        <GoogleMap />
      </div>
    </div>
  );
}

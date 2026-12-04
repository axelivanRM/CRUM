import Button from "@/components/ui/buttons/Button";
import Card from "@/components/ui/cards/Card";
import Label from "@/components/ui/inputs/Label";
import QuantityInput from "@/components/ui/inputs/QuantityInput";
import SearchInput from "@/components/ui/inputs/SearchInput";
import TextInput from "@/components/ui/inputs/TextInput";
import Selector, { Option } from "@/components/ui/selectors/Selector";

export default function NewEmergency() {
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
    <>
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
    </>
  );
}

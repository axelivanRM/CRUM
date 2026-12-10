import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import Selector, { Option } from "@/components/ui/selectors/Selector";
import Card from "@/components/ui/cards/Card";
import Label from "@/components/ui/inputs/Label";

export default function Hospitals() {
  const { hospitals } = useDashboardContext();
  const hospitalOptions: Option[] = hospitals.map((hospital) => ({
    value: String(hospital.id),
    text: hospital.name,
  }));

  return (
    <Card>
      <Label>Hospitales</Label>
      <Selector options={hospitalOptions} />
    </Card>
  );
}

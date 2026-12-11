"use client";

import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import Selector, { Option } from "@/components/ui/selectors/Selector";
import Card from "@/components/ui/cards/Card";
import Label from "@/components/ui/inputs/Label";
import SearchInput from "@/components/ui/inputs/SearchInput";
import { useState, useEffect } from "react";
import Button from "@/components/ui/buttons/Button";

export default function Hospitals() {
  const { hospitals } = useDashboardContext();
  const [hospitalOptions, setHospitalOptions] = useState<Option[]>([]);
  const [selectedHospital, setSelectedHospital] = useState<string | null>(null);

  useEffect(() => {
    const options: Option[] = hospitals.map((hospital) => ({
      value: String(hospital.id),
      text: hospital.name,
    }));
    setHospitalOptions(options);
  }, [hospitals]);

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const searchTerm = event.target.value.toLowerCase();

    const filteredOptions = hospitals
      .filter((hospital) => hospital.name.toLowerCase().includes(searchTerm))
      .map((hospital) => ({
        value: String(hospital.id),
        text: hospital.name,
      }));
    setHospitalOptions(filteredOptions);
  };

  const handleHospitalSelect: React.ChangeEventHandler<HTMLSelectElement> = (
    event,
  ) => {
    console.log("XDDD");
    setSelectedHospital(event.currentTarget.value);
  };

  const handleSelectHospital = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (selectedHospital) {
      console.log("Selected hospital:", selectedHospital);
    }
  };

  return (
    <Card>
      <Label>Hospitales</Label>
      <SearchInput onChange={handleSearchChange} />
      <Selector options={hospitalOptions} onChange={handleHospitalSelect} />
      <Button onClick={handleSelectHospital}>Seleccionar</Button>
    </Card>
  );
}

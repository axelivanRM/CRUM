"use client";

import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { faTruckMedical } from "@fortawesome/free-solid-svg-icons";

export default function EmergencyTest() {
  const { isActive, openView } = useDashboardContext();

  const handleClick = () => {
    openView("emergency");
  };

  return (
    <SidebarButton
      isSelected={isActive("emergency")}
      icon={faTruckMedical}
      onClick={handleClick}
    >
      Prueba de emergencia
    </SidebarButton>
  );
}

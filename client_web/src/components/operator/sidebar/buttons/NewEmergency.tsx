"use client";

import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons";

export default function NewEmergency() {
  const { isActive, openView } = useDashboardContext();

  const handleClick = () => {
    openView("new_emergency");
  };

  return (
    <SidebarButton
      isSelected={isActive("new_emergency")}
      icon={faCirclePlus}
      onClick={handleClick}
    >
      Nueva emergencia
    </SidebarButton>
  );
}

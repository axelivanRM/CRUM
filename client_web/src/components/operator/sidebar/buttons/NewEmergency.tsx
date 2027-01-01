"use client";

import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons";

export default function NewEmergency() {
  const { openView, activeView } = useDashboardContext();

  const handleClick = () => {
    openView("NEW_EMERGENCY");
  };

  return (
    <SidebarButton
      isSelected={activeView === "NEW_EMERGENCY"}
      icon={faCirclePlus}
      onClick={handleClick}
    >
      Nueva emergencia
    </SidebarButton>
  );
}

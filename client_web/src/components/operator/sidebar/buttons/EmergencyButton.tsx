import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { faTruckMedical } from "@fortawesome/free-solid-svg-icons";

interface EmergencyButtonProps {
  emergencyId: number;
}

export default function EmergencyButton({ emergencyId }: EmergencyButtonProps) {
  const { isActiveView: isActive, openView } = useDashboardContext();

  const handleClick = () => {
    openView(`emergency:${emergencyId}`);
  };

  return (
    <SidebarButton
      isSelected={isActive(`emergency:${emergencyId}`)}
      icon={faTruckMedical}
      onClick={handleClick}
    >
      {`Emergencia ${emergencyId}`}
    </SidebarButton>
  );
}

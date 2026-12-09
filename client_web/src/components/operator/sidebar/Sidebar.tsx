import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import SidebarUI from "@/components/ui/sidebar/Sidebar";
import NewEmergency from "./buttons/NewEmergency";
import EmergencyButton from "./buttons/EmergencyButton";

export default function Sidebar() {
  const { emergencies } = useDashboardContext();

  return (
    <SidebarUI>
      <NewEmergency />
      {emergencies.map((emergency) => (
        <EmergencyButton key={emergency.id} emergencyId={emergency.id} />
      ))}
    </SidebarUI>
  );
}

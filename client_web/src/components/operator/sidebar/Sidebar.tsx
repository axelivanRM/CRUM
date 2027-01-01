import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import SidebarUI from "@/components/ui/sidebar/Sidebar";
import NewEmergency from "./buttons/NewEmergency";
import EmergencyButton from "./buttons/EmergencyButton";

export default function Sidebar() {
  return (
    <SidebarUI>
      <NewEmergency />
    </SidebarUI>
  );
}

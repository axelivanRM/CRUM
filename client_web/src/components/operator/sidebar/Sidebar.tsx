import SidebarUI from "@/components/ui/sidebar/Sidebar";
import NewEmergency from "./buttons/NewEmergency";
import EmergencyTest from "./buttons/EmergencyTest";

export default function Sidebar() {
  return (
    <SidebarUI>
      <NewEmergency />
      <EmergencyTest />
    </SidebarUI>
  );
}

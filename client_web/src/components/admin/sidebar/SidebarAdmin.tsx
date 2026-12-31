import SidebarUI from "@/components/ui/sidebar/Sidebar";
import GeneralButton from "./buttons/GeneralButton";
import UserButton from "./buttons/UserButton";
import HospitalButton from "./buttons/HospitalButton";
import EmergencyButton from "@/components/admin/sidebar/buttons/EmergencyButton";
import AssignmentButton from "./buttons/AssignmentButton";
import LogoutButton from "./buttons/LogoutButton";

export default function SidebarAdmin() {
  return (
    <SidebarUI>
      <GeneralButton />
      <UserButton />
      <HospitalButton/>
      <EmergencyButton />
      <AssignmentButton />
      <LogoutButton />
    </SidebarUI>
  );
}
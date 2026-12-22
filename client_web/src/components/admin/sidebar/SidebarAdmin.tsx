import SidebarUI from "@/components/ui/sidebar/Sidebar";
import GeneralButton from "./buttons/GeneralButton";
import UserButton from "./buttons/UserButton";
import HospitalButton from "./buttons/HospitalButton";

export default function SidebarAdmin() {
  return (
    <SidebarUI>
      <GeneralButton />
      <UserButton />
      <HospitalButton/>
    </SidebarUI>
  );
}
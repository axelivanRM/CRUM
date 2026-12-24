"use client";
import { faBell } from "@fortawesome/free-solid-svg-icons";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { useAdminContext } from "@/contexts/admin/AdminContext";

export default function EmergencyButton(){
    const { activeSection, setActiveSection } = useAdminContext();

      return (
        <SidebarButton
          icon={faBell}
          isSelected={activeSection === "emergencies"}
          onClick={() => setActiveSection("emergencies")}
        >
          Emergencias
        </SidebarButton>
      );
}
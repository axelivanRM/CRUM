"use client";
import { faBuilding } from "@fortawesome/free-solid-svg-icons";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { useAdminContext } from "@/contexts/admin/AdminContext";

export default function HospitalButton() {
  const { activeSection, setActiveSection } = useAdminContext();

  return (
    <SidebarButton
      icon={faBuilding}
      isSelected={activeSection === "hospitals"}
      onClick={() => setActiveSection("hospitals")}
    >
      Hospitales
    </SidebarButton>
  );
}
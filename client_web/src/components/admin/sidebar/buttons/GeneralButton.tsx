import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { faGrip } from "@fortawesome/free-solid-svg-icons";
import { useAdminContext } from "@/contexts/admin/AdminContext";

export default function GeneralButton() {
  const { activeSection, setActiveSection } = useAdminContext();
  const isActive = activeSection === "general";

  return (
    <SidebarButton
      icon={faGrip}
      isSelected={isActive}
      onClick={() => setActiveSection("general")}
    >
      Panel general
    </SidebarButton>
  );
}
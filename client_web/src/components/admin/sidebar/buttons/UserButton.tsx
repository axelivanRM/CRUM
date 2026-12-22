"use client";
import { faUsers } from "@fortawesome/free-solid-svg-icons";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { useAdminContext } from "@/contexts/admin/AdminContext";

export default function UserButton() {
  const { activeSection, setActiveSection } = useAdminContext();

  return (
    <SidebarButton
      icon={faUsers}
      isSelected={activeSection === "users"}
      onClick={() => setActiveSection("users")}
    >
      Usuarios
    </SidebarButton>
  );
}
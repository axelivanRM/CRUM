
"use client";
import { faSliders } from "@fortawesome/free-solid-svg-icons";
import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { useAdminContext } from "@/contexts/admin/AdminContext";

export default function ParamsButton() {
    const { activeSection, setActiveSection } = useAdminContext();

    return (
    <SidebarButton
        icon={faSliders}
        isSelected={activeSection === "params"}
        onClick={() => setActiveSection("params")}
    >
        Parametros configurables
    </SidebarButton>
    );
}


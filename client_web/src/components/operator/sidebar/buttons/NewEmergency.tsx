import SidebarButton from "@/components/ui/buttons/SidebarButton";
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons";

export default function NewEmergency() {
  return (
    <SidebarButton isSelected icon={faCirclePlus}>
      Nueva emergencia
    </SidebarButton>
  );
}

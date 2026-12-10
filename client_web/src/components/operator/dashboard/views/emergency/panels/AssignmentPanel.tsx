import Chat from "./Chat";
import AssignmentChat from "./components/AssignmentChat";
import Hospitals from "./Hospitals";
import { Assignment } from "@/types";

interface AssignmentPanelProps {
  assignment: Assignment;
}

export default function AssignmentPanel({ assignment }: AssignmentPanelProps) {
  if (assignment.status === "SEARCHING") {
    return <p>Buscando</p>;
  }

  if (assignment.status === "PENDING_APPROVAL") {
    return <p>Pendiente de aprobación</p>;
  }

  if (assignment.status === "HOSPITAL_REQUEST") {
    return (
      <div>
        <Hospitals />
      </div>
    );
  }

  return (
    <div>
      <AssignmentChat assignment={assignment} />
    </div>
  );
}

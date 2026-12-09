import Chat from "./Chat";
import Hospitals from "./Hospitals";

interface AssignmentPanelProps {
  assignment: any;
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
      <Chat assignment={assignment} />
    </div>
  );
}

import Chat from "./Chat";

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

  return (
    <div>
      <Chat />
    </div>
  );
}

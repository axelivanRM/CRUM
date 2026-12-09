import Card from "@/components/ui/cards/Card";

interface AmbulancesPanelProps {
  assignments: any[];
  onAssignmentClick: (assignment: any) => void;
  activeAssignment: any | null;
}

export default function AmbulancesPanel({
  assignments,
  onAssignmentClick,
  activeAssignment,
}: AmbulancesPanelProps) {
  return (
    <>
      {assignments?.map((assignment) => (
        <Card
          key={assignment.id}
          isClickable
          onClick={() => onAssignmentClick(assignment)}
          isSelected={activeAssignment?.id === assignment.id}
        >
          <p>{assignment.status}</p>
        </Card>
      ))}
    </>
  );
}

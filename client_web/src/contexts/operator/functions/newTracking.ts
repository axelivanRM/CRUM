import { Emergencie, Tracking } from "@/types";

export function newTracking(
  assignmentId: number,
  tracking: Tracking,
  setEmergencies: React.Dispatch<React.SetStateAction<Emergencie[]>>,
): void {
  setEmergencies((prevEmergencies) =>
    prevEmergencies.map((emergency) => ({
      ...emergency,
      assignments: emergency.assignments.map((assignment) => {
        if (assignment.id === assignmentId) {
          return {
            ...assignment,
            tracking: [...assignment.tracking, tracking],
          };
        }

        return assignment;
      }),
    })),
  );
}

import { Alternatives } from "@/types";

export function getAlternativesForAssignment(
  alternativesQueue: Alternatives[],
  assignmentId: number,
): Alternatives | null {
  return alternativesQueue.find((a) => a.assignmentId === assignmentId) ?? null;
}

export function removeAlternatives(
  setAlternativesQueue: React.Dispatch<React.SetStateAction<Alternatives[]>>,
  assignmentId: number,
): void {
  setAlternativesQueue((prev) =>
    prev.filter((a) => a.assignmentId !== assignmentId),
  );
}
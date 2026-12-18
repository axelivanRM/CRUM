import Card from "@/components/ui/cards/Card";
import { useDashboardContext } from "@/contexts/operator/DashboardContext";

interface AmbulancesPanelProps {
  assignments: any[];
  onAssignmentClick: (assignment: any) => void;
  activeAssignment: any | null;
}

const TYPE_LABELS: Record<string, string> = {
  TRANSPORT: "traslado",
  BASIC: "urgencias básicas",
  ADVANCED: "urgencias avanzadas",
  INTENSIVE: "cuidados intensivos",
};

export default function AmbulancesPanel({
  assignments,
  onAssignmentClick,
  activeAssignment,
}: AmbulancesPanelProps) {
  const { getAlternatives } = useDashboardContext();

  return (
    <>
      {assignments?.map((assignment) => (
        <Card
          key={assignment.id}
          isClickable
          onClick={() => onAssignmentClick(assignment)}
          isSelected={activeAssignment?.id === assignment.id}
        >
          {assignment.status === "PENDING_APPROVAL" ? (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "6px 2px",
                width: "100%",
              }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <span
                    style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      backgroundColor: "#FFD600",
                      boxShadow: "0 0 8px 2px rgba(255, 214, 0, 0.55)",
                      display: "inline-block",
                      flexShrink: 0,
                    }}
                  />
                  <strong
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#111",
                      lineHeight: 1.2,
                      fontFamily: "inherit",
                    }}
                  >
                    Asignación en curso
                  </strong>
                </div>
                <span
                  style={{
                    fontSize: "12px",
                    color: "#777",
                    paddingLeft: "26px",
                    fontFamily: "inherit",
                  }}
                >
                  Ambulancia de urgencias{" "}
                  {getAlternatives(assignment.id)?.ambulanceType ||
                    assignment.requestedAmbulanceType}{" "}
                  #{assignment.id}
                </span>
              </div>
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  backgroundColor: "#D32F2F",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
            </div>
          ) : /* 2. ESTADO: AMBULANCIA ACEPTADA (Punto azul) */
          assignment.ambulance?.licensePlate ? (
           <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                padding: "6px 2px",
                width: "100%",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <span
                  style={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    backgroundColor: "#2196F3",
                    boxShadow: "0 0 8px 2px rgba(33, 150, 243, 0.55)",
                    display: "inline-block",
                    flexShrink: 0,
                  }}
                />
                <strong
                  style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#111",
                      lineHeight: 1.2,
                      fontFamily: "inherit",
                  }}
                >
                  En trayecto
                </strong>
              </div>
              <span
                style={{
                  fontSize: "12px",
                  color: "#777",
                  paddingLeft: "26px",
                  fontFamily: "inherit",
                }}
              >
                Ambulancia {assignment.ambulance.licensePlate}
              </span>
            </div>
          ) : (
            /* 3. ESTADO: BUSCANDO */
            <div
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    color: "#9E9E9E",
                    fontSize: "16px",
                    lineHeight: 1,
                  }}
                >
                  ●
                </span>
                <strong style={{ fontSize: "14px" }}>
                  Buscando ambulancias de tipo{" "}
                  {TYPE_LABELS[assignment.requestedAmbulanceType] ||
                    assignment.requestedAmbulanceType}
                </strong>
              </div>
              <span
                style={{ fontSize: "12px", color: "gray", paddingLeft: "20px" }}
              >
                Asignación #{assignment.id}
              </span>
            </div>
          )}
        </Card>
      ))}
    </>
  );
}

import Card from "@/components/ui/cards/Card";
import { useDashboardContext } from "@/contexts/operator/DashboardContext";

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
              }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    style={{
                      color: "#FFC107",
                      fontSize: "16px",
                      lineHeight: 1,
                    }}
                  >
                    ●
                  </span>
                  <strong style={{ fontSize: "14px" }}>
                    Asignación en curso
                  </strong>
                </div>
                <span
                  style={{
                    fontSize: "12px",
                    color: "gray",
                    paddingLeft: "20px",
                  }}
                >
                  {/* Aquí mostramos el tipo de la alternativa si existe, si no, el tipo solicitado */}
                  Ambulancia de urgencias{" "}
                  {getAlternatives(assignment.id)?.ambulanceType ||
                    assignment.requestedAmbulanceType}{" "}
                  #{assignment.id}
                </span>
              </div>
              {/* Punto rojo a la derecha de la tarjeta */}
              <span style={{ color: "#F44336", fontSize: "12px" }}>●</span>
            </div>
          ) : /* 2. ESTADO: AMBULANCIA ACEPTADA (Punto azul) */
          assignment.ambulance ? (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{ color: "#2196F3", fontSize: "16px", lineHeight: 1 }}
                >
                  ●
                </span>
                <strong style={{ fontSize: "14px" }}>En trayecto</strong>
              </div>
              <span
                style={{ fontSize: "12px", color: "gray", paddingLeft: "20px" }}
              >
                Ambulancia {assignment.ambulance.licensePlate}
              </span>
            </div>
          ) : (
            /* 3. ESTADO: BUSCANDO (Sin punto) */
            <p style={{ fontSize: "14px", color: "gray" }}>
              Buscando {assignment.requestedAmbulanceType}...
            </p>
          )}
        </Card>
      ))}
    </>
  );
}

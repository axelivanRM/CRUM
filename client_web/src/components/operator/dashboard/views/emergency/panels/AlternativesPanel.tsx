import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import Card from "@/components/ui/cards/Card";
import { socket } from "@/lib/sockets/socket";

interface AlternativesPanelProps {
  assignment: any;
}

export default function AlternativesPanel({
  assignment,
}: AlternativesPanelProps) {
  const { getAlternatives, removeAlternatives, operator } = useDashboardContext();
  const alternatives = getAlternatives(assignment.id);

  if (!alternatives) {
    return <p>Esperando opciones del servidor...</p>;
  }

  const handleSelect = (ambulance: any) => {
    console.log("Operador eligió la ambulancia:", ambulance);

    socket.emit("operator:response", {
      id: operator?.id,
      key: alternatives.key, // La llave que nos mandó el backend
      response: ambulance, // El objeto de la ambulancia elegida
    });
    removeAlternatives(assignment.id);
  };

   const handleRejectAll = () => {
    // Enviamos false para decirle al backend que rechazamos todas
    socket.emit("operator:response", {
      id: operator?.id,
      key: alternatives.key,
      response: false,
    });

    removeAlternatives(assignment.id);
  };

  return(
     <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <p style={{ fontSize: "12px", color: "gray", marginBottom: "10px" }}>
        No hay ambulancias {assignment.requestedAmbulanceType} disponibles. Elige una alternativa:
      </p>
      {alternatives.alternatives.map((alt) => (
        <Card key={alt.id} isClickable onClick={() => handleSelect(alt)}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                 <strong>🚑 {alt.licensePlate}</strong>
                  <span style={{ fontSize: "12px", color: "gray" }}>
                    Tipo: {alt.ambulanceType} 
                  </span>
            </div>
        </Card>
        ))}
        <button 
         onClick={handleRejectAll}
         style={{ marginTop: "10px", padding: "8px", background: "#ff4d4f", color: "white", borderRadius: "4px", border: "none", cursor: "pointer" }}
         >Rechazar todas</button>
     </div>
  );
}

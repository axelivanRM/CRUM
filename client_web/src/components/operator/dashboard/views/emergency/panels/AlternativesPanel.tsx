import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import Card from "@/components/ui/cards/Card";
//import { socket } from "@/lib/sockets/socket";
import { useState, useEffect } from "react";

const TYPE_LABELS: Record<string, string> = {
  TRANSPORT: "traslado",
  BASIC: "Urgencias básicas",
  ADVANCED: "Urgencias avanzadas",
  INTENSIVE: "Cuidados intensivos",
};

function formatETA(seconds?: number) {
  if (seconds == null) return "--:--";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

interface AlternativesPanelProps {
  assignment: any;
}

export default function AlternativesPanel({
  assignment,
}: AlternativesPanelProps) {
  const { getAlternatives, removeAlternatives, operator } =
    useDashboardContext();
  const [selectedAmbulance, setSelectedAmbulance] = useState<any | null>(null);
  const alternatives = getAlternatives(assignment.id);

  useEffect(() => {
    setSelectedAmbulance(null);
  }, [assignment.id, alternatives?.key]);

  if (!alternatives) {
    return <p>Esperando opciones del servidor...</p>;
  }

  const handleSelect = (ambulance: any) => {
    setSelectedAmbulance(ambulance);
  };

  const handleConfirm = () => {
    if (!selectedAmbulance) return;

    const isValid = alternatives.alternatives.some(
      (a) => a.id === selectedAmbulance.id,
    );
    if (!isValid) {
      setSelectedAmbulance(null);
      return;
    }

    /*
    socket.emit("operator:response", {
      id: operator?.id,
      key: alternatives.key,
      response: selectedAmbulance,
    });
    */

    removeAlternatives(assignment.id);
  };

  const handleRejectAll = () => {
    // Enviamos false para decirle al backend que rechazamos todas
    /*
    socket.emit("operator:response", {
      id: operator?.id,
      key: alternatives.key,
      response: false,
    });
    */

    removeAlternatives(assignment.id);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {/* 1. Tarjeta de aviso */}
      {/* 1. Tarjeta de aviso */}
      <Card>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "10px",
            padding: "6px 4px",
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#C62828", // rojo más opaco como en la imagen
              marginTop: "4px", // alinea con la primera línea del texto
              flexShrink: 0,
            }}
          />
          <p
            style={{
              margin: 0,
              fontSize: "16px",
              fontWeight: 700,
              lineHeight: 1.35,
              color: "#111",
              fontFamily: "inherit",
            }}
          >
            No fue posible localizar una ambulancia de{" "}
            {TYPE_LABELS[assignment.requestedAmbulanceType]?.toLowerCase() ||
              assignment.requestedAmbulanceType.toLowerCase()}{" "}
            con un ETA menor a 10 minutos.
          </p>
        </div>
      </Card>

      {/* 2. Tarjeta de ambulancias alternas */}
      <Card>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            padding: "6px 4px",
          }}
        >
          <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>
            Ambulancias alternas
          </h3>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {alternatives.alternatives.map((alt: any) => {
              const isSelected = selectedAmbulance?.id === alt.id;
              return (
                <button
                  key={alt.id}
                  type="button"
                  onClick={() => handleSelect(alt)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "12px 16px",
                    minHeight: "44px",
                    borderRadius: "999px",
                    border: "none",
                    background: isSelected ? "#E3D7F3" : "#F0F0F0",
                    cursor: "pointer",
                    transition: "background 150ms ease",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "#222",
                    }}
                  >
                    {TYPE_LABELS[alt.ambulanceType] || alt.ambulanceType}
                  </span>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    {/* Reloj SVG */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#666"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>

                    <span
                      style={{
                        fontSize: "14px",
                        color: "#555",
                        fontWeight: 500,
                      }}
                    >
                      {formatETA(alt.ETA)}
                    </span>

                    {/* Check si está seleccionada */}
                    {isSelected && (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#111"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* 3. Botón Confirmar selección (morado, grande) */}
      <button
        onClick={handleConfirm}
        disabled={!selectedAmbulance}
        style={{
          marginTop: "4px",
          padding: "14px 16px",
          borderRadius: "999px",
          border: "none",
          background: selectedAmbulance ? "#5A3D8A" : "#B9A9D6",
          color: "#fff",
          fontSize: "15px",
          fontWeight: 700,
          cursor: selectedAmbulance ? "pointer" : "not-allowed",
          transition: "background 150ms ease, transform 100ms ease",
        }}
      >
        Confirmar selección
      </button>

      {/* Botón Rechazar todas (rojo) */}
      <button
        onClick={handleRejectAll}
        disabled={alternatives.alternatives.length === 0}
        style={{
          marginTop: "4px",
          padding: "14px 16px",
          borderRadius: "999px",
          background:
            alternatives.alternatives.length === 0 ? "#ccc" : "#ff4d4f",
          color: "#fff",
          fontSize: "15px",
          fontWeight: 700,          
          border: "none",
          cursor:
            alternatives.alternatives.length === 0 ? "not-allowed" : "pointer",
        }}
      >
        Rechazar todas
      </button>
    </div>
  );
}

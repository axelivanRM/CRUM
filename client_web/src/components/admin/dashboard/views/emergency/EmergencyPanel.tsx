import GenericTable, { Column } from "../../panel/GenericTable";
import { useState, useEffect } from "react";
import { fetchEmergencies } from "@/contexts/admin/functions/fetchEmergencies";

export type EmergencyType = "HIGH" | "MEDIUM" | "LOW";
export type EmergencyStatus = "ACTIVE" | "COMPLETED" | "CANCELLED";

const EMERGENCY_TYPE_LABELS: Record<EmergencyType, string> = {
  HIGH: "Alta",
  MEDIUM: "Media",
  LOW: "Baja",
};

const STATUS_LABELS: Record<EmergencyStatus, string> = {
  ACTIVE: "Activa",
  COMPLETED: "Completada",
  CANCELLED: "Cancelada",
};

export interface Emergency {
  id: number;
  operatorName: string;
  contactPhone: string;
  emergencyType: EmergencyType;
  status: EmergencyStatus;
  description: string | null;
  address: string;
  location: {
    latitude: number;
    longitude: number;
  };
  startedAt: string;
  closedAt: string | null;
}

export default function EmergencyPanel() {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [filterStatus, setFilterStatus] = useState("");
  const [search, setSearch] = useState("");

  const loadEmergencies = async (searchValue: string = search) => {
    try {
      const data = await fetchEmergencies(searchValue || undefined);
      setEmergencies(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error cargando emergencias:", error);
      setEmergencies([]);
    }
  };

  useEffect(() => {
    loadEmergencies();
  }, []);

  const formatDate = (date?: string | null) => {
    if (!date) return "—";
    const d = new Date(date);
    if (isNaN(d.getTime())) return date;
    return d.toLocaleString("es-MX", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const columns: Column<Emergency>[] = [
    { header: "OPERADOR", render: (emergency) => emergency.operatorName },
    {
      header: "TEL. SOLICITANTE",
      render: (emergency) => emergency.contactPhone,
    },
    {
      header: "TIPO",
      render: (emergency) =>
        EMERGENCY_TYPE_LABELS[emergency.emergencyType] ||
        emergency.emergencyType,
    },
    {
      header: "ESTADO",
      render: (emergency) =>
        STATUS_LABELS[emergency.status] || emergency.status,
    },
    {
      header: "DESCRIPCION",
      render: (emergency) => (
        <div
          style={{
            maxWidth: 260, // limita el ancho para que haga wrap
            whiteSpace: "normal", // permite saltos de línea
            wordBreak: "break-word", // rompe palabras largas si es necesario
            lineHeight: 1.35, // mejora la lectura
          }}
        >
          {emergency.description || "—"}
        </div>
      ),
    },
    { header: "LATITUD", render: (emergency) => emergency.location.latitude },
    { header: "LONGITUD", render: (emergency) => emergency.location.longitude },
    {
      header: "UBICACION",
      render: (emergency) => (
        <div
          style={{
            maxWidth: 220,
            whiteSpace: "normal",
            wordBreak: "break-word",
            lineHeight: 1.35,
          }}
        >
          {emergency.address || "-"}
        </div>
      ),
    },
    {
      header: "INICIO",
      render: (emergency) => formatDate(emergency.startedAt),
    },
    {
      header: "TERMINO",
      render: (emergency) => formatDate(emergency.closedAt),
    },
  ];

  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
      <div style={{ flex: 1 }}>
        <GenericTable<Emergency>
          title="Emergencias"
          filters={{
            options: [{ label: "Todos", value: "" }],
            value: filterStatus,
            onChange: (value) => {
              setFilterStatus(value);
              setSearch("");
              loadEmergencies("");
            },
          }}
          search={{
            placeholder: "Buscar Emergencia...",
            value: search,
            onChange: setSearch,
            onSearch: loadEmergencies,
          }}
          columns={columns}
          rows={emergencies}
          rowKey={(emergency) => emergency.id}
          emptyMessage="No hay emergencias para mostrar."
          footerText={`Mostrando ${emergencies.length} emergencias`}
        />
      </div>
    </div>
  );
}

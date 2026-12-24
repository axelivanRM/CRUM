import GenericTable, { Column } from "../../panel/GenericTable";
import { useState, useEffect } from "react";
import { fetchAssignments } from "@/contexts/admin/functions/fetchAssignments";

const TYPE_LABELS: Record<string, string> = {
  TRANSPORT: "Traslado",
  BASIC: "Básica",
  ADVANCED: "Avanzada",
  INTENSIVE: "Intensiva",
};

const STATUS_LABELS: Record<string, string> = {
SEARCHING: "Buscando",
ASSIGNING: "ASSIGNANDO",
PENDING_APPROVAL: "Aprobación pendiente",
EN_ROUTE: "En camino",
ON_SCENE: "En servicio",
HOSPITAL_REQUEST: "Solicitud hospitalaria",
TRANSPORTING: "transporte",
ON_HOSPITAL: "En hospital",
CONNECTION_LOST: "Conexión perdida",
COMPLETED:"Completada",
CANCELLED: "Cancelada"
};

interface Assignment {
  id: number;
  emergencyDescription: string;
  ambulancePlate: string;
  requestedAt: string | null;
  assignedAt: string | null;
  requestedAmbulanceType: string;
  numericRating: number;
  comment: string;
  status: string;
}

export default function AssignmentPanel() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const loadAssignments = async (searchValue: string = search) => {
    try {
      const data = await fetchAssignments(searchValue || undefined);
      console.log(data);
      setAssignments(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error cargando asignaciones:", error);
      setAssignments([]);
    }
  };

  useEffect(() => {
    loadAssignments();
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


  const columns: Column<Assignment>[] = [
    {
      header: "DESCRIPCION",
      render: (assignment) => (
        <div
          style={{
            maxWidth: 260, // limita el ancho para que haga wrap
            whiteSpace: "normal", // permite saltos de línea
            wordBreak: "break-word", // rompe palabras largas si es necesario
            lineHeight: 1.35, // mejora la lectura
          }}
        >
          {assignment.emergencyDescription}
        </div>
      ),
    },
    { header: "AMBULANCIA", render: (assignment) => assignment.ambulancePlate },
    {
      header: "HORA DE SOLICITUD",
      render: (assignment) => formatDate(assignment.requestedAt),
    },
    {
      header: "HORA DE ASIGNACION",
      render: (assignment) => formatDate(assignment.assignedAt),
    },
    {
      header: "TIPO SOLICITADO",
      render: (assignment) => TYPE_LABELS[assignment.requestedAmbulanceType] || assignment.requestedAmbulanceType,
    },
    {
      header: "CALIFICACION",
      render: (assignment) => assignment.numericRating,
    },
    {
      header: "COMENTARIO",
      render: (assignment) => (
        <div
          style={{
            maxWidth: 260, // limita el ancho para que haga wrap
            whiteSpace: "normal", // permite saltos de línea
            wordBreak: "break-word", // rompe palabras largas si es necesario
            lineHeight: 1.35, // mejora la lectura
          }}
        >
          {assignment.comment}
        </div>
      ),
    },
    {
      header: "ESTADO",
      render: (assignment) => STATUS_LABELS[assignment.status] || assignment.status,
    },
  ];

  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
      <div style={{ flex: 1 }}>
        <GenericTable<Assignment>
          title="Asignaciones"
          filters={{
            options: [{ label: "Todos", value: "" }],
            value: filterStatus,
            onChange: (value) => {
              setFilterStatus(value);
              setSearch("");
              loadAssignments("");
            },
          }}
          search={{
            placeholder: "Buscar Asignación...",
            value: search,
            onChange: setSearch,
            onSearch: loadAssignments,
          }}
          columns={columns}
          rows={assignments}
          rowKey={(assignment) => assignment.id}
          emptyMessage="No hay asignaciones para mostrar."
          footerText={`Mostrando ${assignments.length} asignaciones`}
        />
      </div>
    </div>
  );
}

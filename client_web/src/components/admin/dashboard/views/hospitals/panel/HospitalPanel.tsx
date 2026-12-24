import { useState, useEffect } from "react";
import GenericTable, { Column } from "../../../panel/GenericTable";
import GenericEditForm, { FieldConfig } from "../../../panel/GenericEditForm";
import { fetchHospitals } from "@/contexts/admin/functions/fetchHospitals";
import { fetchUpdateHospital } from "@/contexts/admin/functions/fetchUpdateHospital";
import { fetchRegisterHospital } from "@/contexts/admin/functions/fetchRegisterHospital";
import { fetchDeleteHospital } from "@/contexts/admin/functions/fetchDeleteHospital";

interface Hospital {
  id: number;
  name: string;
  address: string;
  contactPhone: string;
  location: {
    latitude: number;
    longitude: number;
  };
}

export default function HospitalPanel() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [search, setSearch] = useState("");
  const [editingHospital, setEditingHospital] = useState<Hospital | null>(null);
  const [createHospital, setCreateHospital] = useState<boolean>(false);
  const [filterStatus, setFilterStatus] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const loadHospital = async (searchValue: string = search) => {
    try {
      const data = await fetchHospitals(searchValue || undefined);
      setHospitals(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error cargando hospitales:", error);
      setHospitals([]);
    }
  };

  useEffect(() => {
    loadHospital();
  }, []);

  const handleSubmit = async (values: Record<string, any>) => {
    if (!editingHospital && !createHospital) return;

    const payload: Record<string, any> = {
      name: values.name,
      contact_phone: values.contact_phone,
      latitude: values.latitude === "" ? undefined : Number(values.latitude),
      longitude: values.longitude === "" ? undefined : Number(values.longitude),
    };

    let result;

    if (editingHospital) {
      result = await fetchUpdateHospital(editingHospital.id, payload);
      console.log(result);
      if (result.success) setEditingHospital(null);
    } else if (createHospital) {
      result = await fetchRegisterHospital(payload);
      if (result.success) setCreateHospital(false);
    }

    if (!result?.success) {
      const errorMap: Record<string, string> = {};
      (result?.details || []).forEach((d: any) => {
        errorMap[d.field] = d.message;
      });

      if (Object.keys(errorMap).length > 0) {
        setFormErrors(errorMap);
      } else {
        // Si no hay details por campo, mostramos mensaje general
        setFormErrors({ _general: result?.message || "Error al guardar" });
      }
      return;
    }

    setFormErrors({});

    await loadHospital();
  };

  const handleDelete = async (hospital: Hospital) => {
  const confirmed = window.confirm(
    `¿Eliminar el hospital "${hospital.name}"? Esta acción no se puede deshacer.`,
  );
  if (!confirmed) return;

  const result = await fetchDeleteHospital(hospital.id);
  if (!result.success) {
    alert(result.message || "No se pudo eliminar el hospital");
    return;
  }
  await loadHospital();
};

  const columns: Column<Hospital>[] = [
    { header: "NOMBRE", render: (hospital) => hospital.name },
    {
      header: "NUMERO TELEFONICO",
      render: (hospital) => hospital.contactPhone,
    },
    { header: "LATITUD", render: (hospital) => hospital.location.latitude },
    { header: "LONGITUD", render: (hospital) => hospital.location.longitude },
    { header: "UBICACION", render: (hospital) => hospital.address },
  ];

  const getFields = (): FieldConfig[] => [
    { name: "name", label: "Nombre", type: "text" },
    { name: "contact_phone", label: "Número telefónico", type: "text" },
    { name: "latitude", label: "Latitud", type: "number" },
    { name: "longitude", label: "Longitud", type: "number" },
  ];

  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
      <div style={{ flex: 1 }}>
        <GenericTable<Hospital>
          title="Hospitales"
          registerButton={{
            label: "+ Registrar hospital",
            onClick: () => {
              setEditingHospital(null);
              setCreateHospital(true);
              setFormErrors({});
            },
          }}
          filters={{
            options: [{ label: "Todos", value: "" }],
            value: filterStatus,
            onChange: (value) => {
              setFilterStatus(value);
              setSearch("");
              loadHospital("");
            },
          }}
          search={{
            placeholder: "Buscar Hospital...",
            value: search,
            onChange: setSearch,
            onSearch: loadHospital,
          }}
          columns={columns}
          rows={hospitals}
          rowKey={(hospital) => hospital.id}
          onEdit={(hospital) => {
            setCreateHospital(false);
            setEditingHospital(hospital);
            setFormErrors({});
          }}
          onDelete={(hospital) => handleDelete(hospital)}
          emptyMessage="No hay hospitales para mostrar."
          footerText={`Mostrando ${hospitals.length} hospitales`}
        />
      </div>
      {(editingHospital || createHospital) && (
        <div
          style={{
            width: 320,
            position: "sticky",
            top: "1rem",
            alignSelf: "flex-start",
          }}
        >
          {editingHospital && (
            <GenericEditForm
              key={`edit-${editingHospital.id}`}
              title={`Editar (${editingHospital.name})`}
              fields={getFields()}
              initialData={{
                name: editingHospital.name,
                contact_phone: editingHospital.contactPhone,
                latitude: editingHospital.location.latitude,
                longitude: editingHospital.location.longitude,
              }}
              onSubmit={handleSubmit}
              onCancel={() => setEditingHospital(null)}
              errors={formErrors}
            />
          )}

          {createHospital && (
            <GenericEditForm
              key={"create"}
              title={"Nuevo Hospital"}
              fields={getFields()}
              initialData={{}}
              onSubmit={handleSubmit}
              onCancel={() => {
                setEditingHospital(null);
                setCreateHospital(false);
                setFormErrors({});
              }}
              errors={formErrors}
            />
          )}
        </div>
      )}
    </div>
  );
}

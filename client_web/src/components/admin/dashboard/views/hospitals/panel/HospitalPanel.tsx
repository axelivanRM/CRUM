import { useState, useEffect } from "react";
import GenericTable, { Column } from "../../../panel/GenericTable";
import GenericEditForm, { FieldConfig } from "../../../panel/GenericEditForm";
import styles from "../../../panel/GenericTable.module.css";
import { fetchHospitals } from "@/contexts/admin/functions/fetchHospitals";
import { fetchUpdateHospital } from "@/contexts/admin/functions/fetchUpdateHospital";
import { fetchRegisterHospital } from "@/contexts/admin/functions/fetchRegisterHospital";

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
      latitude: values.latitude,
      longitude: values.longitude,
    };

    if (editingHospital) {
      await fetchUpdateHospital(editingHospital.id, payload);
      setEditingHospital(null);
    } else if (createHospital) {
      await fetchRegisterHospital(payload);
      setCreateHospital(false);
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
          title=" Hospital"
          registerButton={{
            label: "+ Registrar hospital",
            onClick: () => {
              setEditingHospital(null);
              setCreateHospital(true);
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
          }}
          onDelete={(hospital) => console.log(hospital)}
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
            />
          )}

          {createHospital && (
            <GenericEditForm
              title={`Nuevo Hospital)`}
              fields={getFields()}
              initialData={{}}
              onSubmit={handleSubmit}
              onCancel={() => setCreateHospital(false)}
            />
          )}
        </div>
      )}
    </div>
  );
}

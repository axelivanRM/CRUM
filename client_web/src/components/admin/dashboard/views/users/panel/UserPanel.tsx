import { useEffect, useState } from "react";
import { fetchUsers } from "@/contexts/admin/functions/fetchUser";
import { fetchDeleteUser } from "@/contexts/admin/functions/fetchDeleteUser";
import { fetchUpdateUser } from "@/contexts/admin/functions/fetchUpdateUser";
import GenericEditForm, { FieldConfig } from "../../../panel/GenericEditForm";
import GenericTable, { Column } from "../../../panel/GenericTable";
import {fetchRegisterUser} from "@/contexts/admin/functions/fetchRegisterUser"
import styles from "../../../panel/GenericTable.module.css";

interface User {
  user_id: number;
  username: string;
  role: string;
  totp_enabled: boolean;
  license_plate: string | null;
  ambulance_type: string | null;
  operational_base: string | null;
  full_name: string | null;
  headquarters: string | null;
}

const TYPE_LABELS: Record<string, string> = {
  TRANSPORT: "Traslado",
  BASIC: "Básica",
  ADVANCED: "Avanzada",
  INTENSIVE: "Intensiva",
};

const ROLE_LABELS: Record<string, string> = {
  AMBULANCE: "Ambulancia",
  OPERATOR: "Operador",
  ADMIN: "Admin",
};

const badgeClassFor = (role: string) => {
  if (role === "AMBULANCE") return styles.badgeAmbulance;
  if (role === "OPERATOR") return styles.badgeOperator;
  return styles.badgeAdmin;
};

export default function UserPanel() {
  const [users, setUsers] = useState<User[]>([]);
  const [filterRole, setFilterRole] = useState<string>("");
  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showRoleSelector, setShowRoleSelector] = useState(false);
  const [creatingRole, setCreatingRole] = useState<"AMBULANCE" | "OPERATOR" | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const loadUsers = async () => {
    const data = await fetchUsers({
      role: filterRole || undefined,
      search: search || undefined,
    });
    setUsers(Array.isArray(data) ? data : []);
  };

  const handleDelete = async (userId: number, username: string) => {
    const confirmed = window.confirm(
      `¿Eliminar al usuario "${username}"? Esta acción no se puede deshacer.`,
    );
    if (!confirmed) return;

    try {
      await fetchDeleteUser(userId);
      await loadUsers(); // recargar la lista
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("No se pudo eliminar el usuario");
    }
  };

  useEffect(() => {
    loadUsers();
  }, [filterRole]);

  const NameOrPlate = (user: User) => {
    if (user.role === "AMBULANCE") {
      const type =
        TYPE_LABELS[user.ambulance_type || ""] || user.ambulance_type || "";
      return `${user.license_plate || ""} · ${type}`;
    }
    if (user.role === "OPERATOR") return user.full_name || "";

    return "Administrador";
  };

  const baseOrHeadquarters = (user: User) => {
    if (user.role === "AMBULANCE") return user.operational_base || "";
    if (user.role === "OPERATOR") return user.headquarters || "";
    return "Sede Central";
  };

  const getFieldsByRole = (role: string): FieldConfig[] => {
   const fields: FieldConfig[] = [
      { name: "username", label: "Usuario", type: "text" },
      { name: "password", label: "Contraseña nueva", type: "password" },
    ];

    if (role === "AMBULANCE") {
      return [
        ...fields,
        { name: "license_plate", label: "Placa", type: "text" },
        {
          name: "ambulance_type",
          label: "Tipo de ambulancia",
          type: "select",
          options: [
            { label: "Traslado", value: "TRANSPORT" },
            { label: "Básica", value: "BASIC" },
            { label: "Avanzada", value: "ADVANCED" },
            { label: "Intensiva", value: "INTENSIVE" },
          ],
        },
        { name: "operational_base", label: "Base operacional", type: "text" },
      ];
    }

    if (role === "OPERATOR") {
      return [
        ...fields,
        { name: "full_name", label: "Nombre", type: "text" },
        { name: "headquarters", label: "Sede", type: "text" },
      ];
    }

    return fields;
  };

  const handleSubmitEdit = async (values: Record<string, any>) => {
  if (!editingUser) return;

  const payload: Record<string, any> = {
    username: values.username,
  };

  if (values.password) payload.password = values.password;

  if (editingUser.role === "AMBULANCE") {
    payload.license_plate = values.license_plate;
    payload.ambulance_type = values.ambulance_type;
    payload.operational_base = values.operational_base;
  } else if (editingUser.role === "OPERATOR") {
    payload.full_name = values.full_name;
    payload.headquarters = values.headquarters;
  }

  const result = await fetchUpdateUser(editingUser.user_id, payload);

  if (!result?.success) {
    const errorMap: Record<string, string> = {};
    (result?.details || []).forEach((d: any) => {
      errorMap[d.field] = d.message;
    });

    if (Object.keys(errorMap).length > 0) {
      setFormErrors(errorMap);
    } else {
      setFormErrors({ _general: result?.message || "Error al guardar" });
    }
    return;
  }

  setFormErrors({});
  setEditingUser(null);
  await loadUsers();
};


  const handleSubmitCreate = async (values: Record<string, any>) => {
  if (!creatingRole) return;

  const body: Record<string, any> = {
    username: values.username,
    password: values.password,
  };

  if (creatingRole === "AMBULANCE") {
    body.licensePlates = values.license_plate;
    body.ambulanceType = values.ambulance_type;
    body.operationalBase = values.operational_base;
  } else if (creatingRole === "OPERATOR") {
    body.fullName = values.full_name;
    body.headquarters = values.headquarters;
  }

  const result = await fetchRegisterUser(creatingRole, body);

  if (!result?.success) {
    const fieldMap: Record<string, string> = {
      licensePlates: "license_plate",
      ambulanceType: "ambulance_type",
      operationalBase: "operational_base",
      fullName: "full_name",
      headquarters: "headquarters",
      username: "username",
      password: "password",
    };

    const errorMap: Record<string, string> = {};
    (result?.details || []).forEach((d: any) => {
      const mapped = fieldMap[d.field] || d.field;
      errorMap[mapped] = d.message;
    });

    if (Object.keys(errorMap).length > 0) {
      setFormErrors(errorMap);
    } else {
      setFormErrors({ _general: result?.message || "Error al guardar" });
    }
    return;
  }

  setFormErrors({});
  setCreatingRole(null);
  await loadUsers();
};


  const columns: Column<User>[] = [
    { header: "USUARIO", render: (user) => user.username },
    { header: "NOMBRE / PLACA", render: (user) => NameOrPlate(user) },
    {
      header: "ROL",
      render: (user) => (
        <span className={`${styles.badge} ${badgeClassFor(user.role)}`}>
          {ROLE_LABELS[user.role] || user.role}
        </span>
      ),
    },
    { header: "BASE / SEDE", render: (user) => baseOrHeadquarters(user) },
    { header: "2FA", render: (user) => (user.totp_enabled ? "Sí" : "No") },
  ];

  return (
    <div className={styles.container}>
      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <GenericTable<User>
            title="Usuarios"
            registerButton={{
              label: "+ Registrar usuario",
              onClick: () => {
                setEditingUser(null);
                setShowRoleSelector(true);
                setCreatingRole(null);
              },
            }}
            filters={{
              options: [
                { label: "Todos", value: "" },
                { label: "Ambulancias", value: "AMBULANCE" },
                { label: "Operadores", value: "OPERATOR" },
              ],
              value: filterRole,
              onChange: setFilterRole,
            }}
            search={{
              placeholder: "Buscar por usuario o nombre...",
              value: search,
              onChange: setSearch,
              onSearch: loadUsers,
            }}
            columns={columns}
            rows={users}
            rowKey={(user) => user.user_id}
            onEdit={(user) => {
              setShowRoleSelector(false);
              setCreatingRole(null);
              setEditingUser(user);
              setFormErrors({});
            }}
            onDelete={(user) => handleDelete(user.user_id, user.username)}
            emptyMessage="No hay usuarios para mostrar."
            footerText={`Mostrando ${users.length} usuarios`}
          />
        </div>

        {(editingUser || showRoleSelector || creatingRole) && (
          <div
            style={{
              width: 320,
              position: "sticky",
              top: "1rem",
              alignSelf: "flex-start",
            }}
          >
            {editingUser && (
              <GenericEditForm
                key={`edit-${editingUser.user_id}`}
                title={`Editar usuario (${editingUser.role})`}
                fields={getFieldsByRole(editingUser.role)}
                initialData={
                  editingUser.role === "AMBULANCE"
                    ? {
                        username: editingUser.username,
                        license_plate: editingUser.license_plate,
                        ambulance_type: editingUser.ambulance_type,
                        operational_base: editingUser.operational_base,
                      }
                    : editingUser.role === "OPERATOR"
                      ? {
                          username: editingUser.username,
                          full_name: editingUser.full_name,
                          headquarters: editingUser.headquarters,
                        }
                      : { username: editingUser.username }
                }
                onSubmit={handleSubmitEdit}
                onCancel={() => setEditingUser(null)}
                errors={formErrors}
              />
            )}

            {showRoleSelector && !creatingRole && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <h3>¿Qué deseas registrar?</h3>
                <button
                className={styles.registerButton}
                  onClick={() => {
                    setCreatingRole("AMBULANCE");
                    setShowRoleSelector(false);
                  }}
                >
                  Ambulancia
                </button>
                <button
                className={styles.registerButton}
                  onClick={() => {
                    setCreatingRole("OPERATOR");
                    setShowRoleSelector(false);
                  }}
                >
                  Operador
                </button>
                <button className={styles.registerButton} onClick={() => setShowRoleSelector(false)}>
                  Cancelar
                </button>
              </div>
            )}

            {creatingRole && (
              <GenericEditForm
                key="create"
                title={`Registrar ${creatingRole === "AMBULANCE" ? "ambulancia" : "operador"}`}
                fields={getFieldsByRole(creatingRole)}
                initialData={{}}
                onSubmit={handleSubmitCreate}
                onCancel={() => { setCreatingRole(null); setFormErrors({}); }}
                errors={formErrors}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

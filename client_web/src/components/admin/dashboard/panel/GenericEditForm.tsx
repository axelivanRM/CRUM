import { useState } from "react";
import styles from "./GenericEditForm.module.css";
import { title } from "process";

export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "password" | "select" | "number";
  options?: { label: string; value: string }[];
  disabled?: boolean;
};

interface GenericFormProp {
  title: string;
  fields: FieldConfig[];
  initialData: Record<string, any>;
  onSubmit: (values: Record<string, any>) => Promise<void>;
  onCancel?: () => void;
}

export default function GenericEditionForm({
  title,
  fields,
  initialData,
  onSubmit,
  onCancel,
}: GenericFormProp) {
  const [values, setValues] = useState<Record<string, any>>(() => {
    const init: Record<string, any> = {};
    fields.forEach((field) => {
      init[field.name] = initialData?.[field.name] ?? "";
    });
    return init;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (name: string, value: any) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await onSubmit(values);
    } catch (err: any) {
      setError(err?.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

   return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>{title}</h2>

      {fields.map((field) => (
        <div key={field.name} className={styles.field}>
          <label className={styles.label}>{field.label}</label>

          {field.type === "select" ? (
            <select
              className={styles.input}
              value={values[field.name]}
              disabled={field.disabled}
              onChange={(e) => handleChange(field.name, e.target.value)}
            >
              <option value="">Selecciona...</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              className={styles.input}
              type={field.type}
              value={values[field.name]}
              disabled={field.disabled}
              onChange={(e) =>
                handleChange(
                  field.name,
                  field.type === "number" ? Number(e.target.value) : e.target.value,
                )
              }
            />
          )}
        </div>
      ))}

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.actions}>
        <button type="submit" className={styles.saveButton} disabled={loading}>
          {loading ? "Guardando..." : "Guardar"}
        </button>
        {onCancel && (
          <button type="button" className={styles.cancelButton} onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );

}

import GenericTable, {Column} from "@/components/admin/dashboard/panel/GenericTable";
import GenericEditionForm, {FieldConfig} from "@/components/admin/dashboard/panel/GenericEditForm"; 
import {useState, useEffect} from "react";
import { fetchUpdateParam} from "@/contexts/admin/functions/fetchUpdateParams";
import { fetchParams } from "@/contexts/admin/functions/fetchParams";

interface ParamRow {
  key: string;
  value: any;
}

export default function ParamsPanel() {
    const [params, setParams] = useState<ParamRow[]>([]);
    const [editingKey, setEditingKey] = useState<string | null>(null);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});
    const [editingValue, setEditingValue] = useState<any>(null);

    const loadParams = async() => {
        try{
            const data =  await fetchParams();
            const row: ParamRow[] = Object.entries(data).map(([key, value])=>({key, value})); 
            setParams(row);
        }catch(error){
            console.error("Error al cargar parámetros:", error);
            setParams([]);
        }
    }

    useEffect(()=>{
        loadParams();
    },[]);

    const handleSubmit = async( values: Record<string, any>)=>{

        if(!editingKey) return;
        const value = values.value === "" ? undefined : Number(values.value);

        const result = await fetchUpdateParam(editingKey, value);

        if (!result.success) {
        const errorMap: Record<string, string> = {};
        (result.details || []).forEach((d: any) => {
        errorMap[d.field] = d.message;
      });

      setFormErrors(
        Object.keys(errorMap).length > 0 ? errorMap : { _general: result.message || "Error al guardar" },
      );
      return;
    }
    setFormErrors({});
    setEditingKey(null);
    setEditingValue(null);
    await loadParams();
  }

    const columns: Column<ParamRow>[] = [
        {header: "Parametro", render: (row) => row.key},
        {header: "Valor", render: (row) => row.value},  
    ];

    const getFields= (): FieldConfig[] => [
        {name: "value", label: editingKey || "Valor", type: "number"},
    ];

    return (
        <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
                <GenericTable<ParamRow>
                title = "Parametros Configurables"
                columns = {columns}
                rows = {params}
                rowKey={(row) => row.key}
                onEdit = {(row)=>{
                  setEditingKey(row.key);
                  setEditingValue(row.value);
                  setFormErrors({});
                }}
                emptyMessage="Cargando parámetros..."
                footerText={`Mostrando ${params.length} parámetros`}
                />
            </div>
            {editingKey && (
                <div
                    style={{
                        width: 320,
                        position: "sticky",
                        top: "1rem",
                        alignSelf: "flex-start",
                    }}
                >
                    <GenericEditionForm
                      key={`edit-${editingKey}`}
                      title={`Editar ${editingKey}`}
                      fields={getFields()}
                      initialData= {{value: editingValue}}
                      onSubmit={handleSubmit}
                      onCancel = {()=>{
                        setEditingKey(null);
                        setEditingValue(null);
                        setFormErrors({});
                      }}
                      errors={formErrors}
                    />
                </div>
            )}
        </div>
    );
} 

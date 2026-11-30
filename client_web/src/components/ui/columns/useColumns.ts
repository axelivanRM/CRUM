import { useContext } from "react";
import { ColumnsContext } from "./ColumnsContext";

export function useColumns() {
  const context = useContext(ColumnsContext);

  if (!context) {
    throw new Error("useColumns debe utilizarse dentro de Columns");
  }

  return context;
}

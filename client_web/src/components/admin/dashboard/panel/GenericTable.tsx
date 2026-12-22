"use client";
import { ReactNode } from "react";
import styles from "./GenericTable.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";

export interface Column<T> {
  header: string;
  render: (row: T) => ReactNode;
}

export interface FilterOption {
  label: string;
  value: string;
}

interface DataTableProps<T> {
  title?: string;
  registerButton?: {
    label: string;
    onClick: () => void;
  };
  filters?: {
    options: FilterOption[];
    value: string;
    onChange: (value: string) => void;
  };
  search?: {
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    onSearch: () => void;
  };
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string | number;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  emptyMessage?: string;
  footerText?: string;
}

export default function DataTable<T>({
  title,
  registerButton,
  filters,
  search,
  columns,
  rows,
  rowKey,
  onEdit,
  onDelete,
  emptyMessage = "No hay registros para mostrar.",
  footerText,
}: DataTableProps<T>) {
  return (
    <div className={styles.container}>
      {(title || registerButton) && (
        <div className={styles.header}>
          {title && <h1 className={styles.title}>{title}</h1>}
          {registerButton && (
            <button
              className={styles.registerButton}
              onClick={registerButton.onClick}
            >
              {registerButton.label}
            </button>
          )}
        </div>
      )}
      {(search || filters) && (
        <div className={styles.filters}>
          {search && (
            <input
              placeholder={search.placeholder}
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && search.onSearch()}
              className={styles.searchInput}
            />
          )}
          {filters?.options.map((filter) => (
            <button
              key={filter.value}
              onClick={() => filters.onChange(filter.value)}
              className={`${styles.filterButton} ${
                filters.value === filter.value ? styles.filterButtonActive : ""
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      )}
      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.tableHeadRow}>
              {columns.map((col) => (
                <th key={col.header} className={styles.tableHeadCell}>
                  {col.header}
                </th>
              ))}
              {(onEdit || onDelete) && (
                <th className={styles.tableHeadCell}>ACCIONES</th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={rowKey(row)}
                className={`${styles.tableRow} ${
                  idx % 2 === 0 ? "" : styles.tableRowAlt
                }`}
              >
                {columns.map((col, i) => (
                  <td key={i} className={styles.cell}>
                    {col.render(row)}
                  </td>
                ))}
                {(onEdit || onDelete) && (
                  <td className={styles.actionsCell}>
                    <div className={styles.actions}>
                      {onEdit && (
                        <button
                          className={styles.editButton}
                          onClick={() => onEdit(row)}
                          title="Editar"
                        >
                          <FontAwesomeIcon icon={faPen} />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          className={styles.deleteButton}
                          onClick={() => onDelete(row)}
                          title="Eliminar"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + (onEdit || onDelete ? 1 : 0)}
                  className={styles.emptyCell}
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {footerText && <div className={styles.footer}>{footerText}</div>}
      </div>
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import styles from "./Columns.module.css";

interface ColumnsProps {
  children: ReactNode;
}

export default function Columns({ children }: ColumnsProps) {
  return <div className={styles.container}>{children}</div>;
}

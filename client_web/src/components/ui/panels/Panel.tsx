"use client";

import type { ReactNode } from "react";
import styles from "./Panel.module.css";
import Card from "../cards/Card";

interface PanelProps {
  children?: ReactNode;
  title?: string | ReactNode;
  minWidth?: number;
  onClose?: () => void;
  hidden?: boolean;
}

export default function Panel({
  children,
  title,
  onClose,
  hidden = false,
}: PanelProps) {
  return (
    <section
      className={styles.container}
      style={{
        ...(hidden && { display: "none" }),
      }}
    >
      <div className={styles.header}>
        <div className={styles.title}>
          {title && (
            <Card>
              <div className={styles.text}>{title}</div>
            </Card>
          )}
        </div>

        <button className={styles.closeButton} onClick={onClose}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
      <div className={styles.content}>{children}</div>
      <div className={styles.resizeHandle} aria-hidden="true">
        <svg
          className={styles.resizeBar}
          strokeWidth="100%"
          preserveAspectRatio="none"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M6 0 V80" />
        </svg>
      </div>
    </section>
  );
}

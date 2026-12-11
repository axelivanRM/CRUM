"use client";

import { useState, useRef } from "react";
import type { ReactNode, MouseEvent } from "react";
import styles from "./Panel.module.css";
import Card from "../cards/Card";

interface PanelProps {
  children?: ReactNode;
  position: number;
  title?: string;
  defaultWidth?: number;
  minWidth?: number;
  onClose?: () => void;
  hidden?: boolean;
}

export default function Panel({
  children,
  position = 0,
  title,
  defaultWidth = 350,
  minWidth = 350,
  onClose,
  hidden = false,
}: PanelProps) {
  const [width, setWidth] = useState(defaultWidth);

  const panelRef = useRef<HTMLDivElement>(null);

  const handleResize = (event: MouseEvent<HTMLDivElement>) => {
    const startX = event.clientX;
    const startWidth = panelRef.current!.getBoundingClientRect().width;

    const handleMouseMove = (event: globalThis.MouseEvent) => {
      setWidth(Math.max(minWidth, startWidth + event.clientX - startX));
    };

    const handleMouseUp = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      setWidth(panelRef.current!.getBoundingClientRect().width);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    event.preventDefault();
  };

  return (
    <section
      ref={panelRef}
      className={styles.container}
      style={{
        zIndex: 100 - position,
        width,
        minWidth,
        ...(hidden && { display: "none" }),
      }}
    >
      <div className={styles.header}>
        <div className={styles.title}>
          <Card>
            <div className={styles.text}>{title}</div>
          </Card>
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
      <div className={styles.scroll}>
        <div className={styles.content}>{children}</div>
      </div>

      <div className={styles.resizeHandle} onMouseDown={handleResize}>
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

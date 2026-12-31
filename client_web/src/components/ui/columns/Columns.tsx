"use client";

import {
  Children,
  Fragment,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import styles from "./Columns.module.css";

type ColumnsProps = {
  children: ReactNode;
  gap?: number | string;
  className?: string;
};

type DragState = {
  index: number;
  startX: number;
  widths: number[];
  minWidths: number[];
  freeSpace: number;
};

const KEYBOARD_STEP = 16;

function measureMinWidth(element: HTMLElement) {
  const previousStyle = element.style.cssText;
  element.style.flex = "none";
  element.style.width = "min-content";
  const width = element.getBoundingClientRect().width;
  element.style.cssText = previousStyle;
  return width;
}

export default function Columns({
  children,
  gap = 12,
  className,
}: ColumnsProps) {
  const items = Children.toArray(children);
  const containerRef = useRef<HTMLDivElement>(null);
  const columnRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragRef = useRef<DragState | null>(null);
  // undefined means the column uses its minimum width
  const [widths, setWidths] = useState<(number | undefined)[]>([]);

  const hasValidWidths = widths.length === items.length;

  function createDragState(index: number, startX: number): DragState {
    const columns = columnRefs.current.slice(
      0,
      items.length,
    ) as HTMLDivElement[];
    const currentWidths = columns.map((el) => el.getBoundingClientRect().width);
    const minWidths = columns.map(measureMinWidth);

    // The free space is whatever the next sibling can give up
    const sibling = containerRef.current!
      .nextElementSibling as HTMLElement | null;
    const freeSpace = sibling
      ? Math.max(
          0,
          sibling.getBoundingClientRect().width - measureMinWidth(sibling),
        )
      : 0;

    return { index, startX, widths: currentWidths, minWidths, freeSpace };
  }

  function resize(drag: DragState, deltaX: number) {
    const { index, widths, minWidths, freeSpace } = drag;
    const nextWidths = [...widths];
    const available = (i: number) => Math.max(0, widths[i] - minWidths[i]);

    if (deltaX < 0) {
      // Shrink this column first, then each one to its left
      let remaining = -deltaX;
      for (let i = index; i >= 0 && remaining > 0; i--) {
        const taken = Math.min(remaining, available(i));
        nextWidths[i] -= taken;
        remaining -= taken;
      }
    } else {
      // How much the columns on the right can give up
      let shrinkable = 0;
      for (let i = index + 1; i < widths.length; i++) {
        shrinkable += available(i);
      }

      const growth = Math.min(deltaX, freeSpace + shrinkable);
      nextWidths[index] += growth;

      // Use the empty space first, then take from each neighbor in order
      let deficit = growth - freeSpace;
      for (let i = index + 1; i < nextWidths.length && deficit > 0; i++) {
        const taken = Math.min(deficit, available(i));
        nextWidths[i] -= taken;
        deficit -= taken;
      }
    }

    setWidths(nextWidths);
  }

  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>,
    index: number,
  ) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = createDragState(index, event.clientX);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (drag) resize(drag, event.clientX - drag.startX);
  }

  function stopDragging() {
    dragRef.current = null;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    resize(createDragState(index, 0), direction * KEYBOARD_STEP);
  }

  function resetColumn(index: number) {
    setWidths((previous) =>
      previous.map((width, i) => (i === index ? undefined : width)),
    );
  }

  return (
    <div ref={containerRef} className={[styles.container, className].join(" ")}>
      {items.map((child, index) => (
        <Fragment
          key={typeof child === "object" && "key" in child ? child.key : index}
        >
          <div
            ref={(element) => {
              columnRefs.current[index] = element;
            }}
            className={styles.column}
            style={{
              zIndex: items.length - index,
              width: hasValidWidths ? widths[index] : undefined,
            }}
          >
            {child}

            <div
              role="separator"
              aria-orientation="vertical"
              aria-label={`Resize column ${index + 1}`}
              tabIndex={0}
              className={styles.handle}
              onPointerDown={(event) => handlePointerDown(event, index)}
              onPointerMove={handlePointerMove}
              onPointerUp={stopDragging}
              onLostPointerCapture={stopDragging}
              onKeyDown={(event) => handleKeyDown(event, index)}
              onDoubleClick={() => resetColumn(index)}
            />
          </div>
        </Fragment>
      ))}
    </div>
  );
}

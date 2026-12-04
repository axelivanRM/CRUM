import styles from "./Card.module.css";

interface CardProps {
  children?: React.ReactNode;
  isClickable?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  isSelected?: boolean;
}

export default function Card({
  children,
  isClickable,
  onClick,
  isSelected,
}: CardProps) {
  return (
    <div
      className={
        styles.container +
        " " +
        (isClickable ? styles.isClickable : "") +
        " " +
        (isSelected ? styles.isSelected : "")
      }
      onClick={onClick}
    >
      {children}
    </div>
  );
}

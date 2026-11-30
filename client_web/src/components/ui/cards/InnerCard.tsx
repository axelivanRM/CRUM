import styles from "./InnerCard.module.css";

interface InnerCardProps {
  children?: React.ReactNode;
  color?: "primary" | "secondary" | "terciary";
}

export default function InnerCard({
  children,
  color = "terciary",
}: InnerCardProps) {
  return (
    <div className={styles.container + " " + styles[color]}>{children}</div>
  );
}

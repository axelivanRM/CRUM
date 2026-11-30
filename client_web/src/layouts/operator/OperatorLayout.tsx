import styles from "./OperatorLayout.module.css";

interface OperatorLayoutProps {
  children?: React.ReactNode;
}

export default function OperatorLayout({ children }: OperatorLayoutProps) {
  return <main className={styles.container}>{children}</main>;
}

import SocketProvider from "@/lib/SocketProvider";
import styles from "./OperatorLayout.module.css";

interface OperatorLayoutProps {
  children?: React.ReactNode;
}

export default function OperatorLayout({ children }: OperatorLayoutProps) {
  return (
    <SocketProvider>
      <main className={styles.container}>{children}</main>
    </SocketProvider>
  );
}

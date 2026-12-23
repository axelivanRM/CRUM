import SocketProvider from "@/services/sockets/SocketProvider";
import { DashboardContextProvider } from "@/contexts/operator/DashboardContext";
import styles from "./OperatorLayout.module.css";

interface OperatorLayoutProps {
  children?: React.ReactNode;
}

export default function OperatorLayout({ children }: OperatorLayoutProps) {
  return (
    <SocketProvider>
      <DashboardContextProvider>
        <main className={styles.container}>{children}</main>
      </DashboardContextProvider>
    </SocketProvider>
  );
}

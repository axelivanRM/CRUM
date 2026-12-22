import SidebarAdmin from "@/components/admin/sidebar/SidebarAdmin";
import styles from "./AdminLayout.module.css";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className={styles.layout}>
      <SidebarAdmin />
      <main className={styles.content}>{children}</main>
    </div>
  );
}
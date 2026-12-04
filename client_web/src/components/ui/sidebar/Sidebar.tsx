import styles from "./Sidebar.module.css";

interface SidebarProps {
  children?: React.ReactNode;
}

export default function Sidebar({ children }: SidebarProps) {
  return (
    <aside className={styles.container}>
      <header className={styles.header}>
        <div>CRUM</div>
      </header>
      <nav>{children}</nav>
    </aside>
  );
}

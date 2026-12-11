import styles from "./LoginLayout.module.css";

interface LoginLayoutProps {
  children: React.ReactNode;
}

export default function LoginLayout({ children }: LoginLayoutProps) {
  return <main className={styles.container}>{children}</main>;
}

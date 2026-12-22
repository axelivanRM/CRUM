"use client";

import { useAdminContext } from "@/contexts/admin/AdminContext";
import SidebarAdmin from "@/components/admin/sidebar/SidebarAdmin";
import styles from "./AdminDashboard.module.css";
import UserPanel from "@/components/admin/dashboard/views/users/panel/UserPanel";
import HospitalPanel from "@/components/admin/dashboard/views/hospitals/panel/HospitalPanel";
export default function AdminDashboard() {
  const { activeSection } = useAdminContext();

  return (
    <div className={styles.layout}>
      <SidebarAdmin />
      <main className={styles.content}>
        {activeSection === "general" && <p>Panel general</p>}
        {activeSection === "users" && <UserPanel/>}
        {activeSection === "emergencies" && <p>Emergencias</p>}
        {activeSection === "assignments" && <p>Asignaciones</p>}
        {activeSection === "hospitals" && <HospitalPanel/>}
      </main>
    </div>
  );
}
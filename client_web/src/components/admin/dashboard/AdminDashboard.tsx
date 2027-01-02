"use client";

import { useAdminContext } from "@/contexts/admin/AdminContext";
import SidebarAdmin from "@/components/admin/sidebar/SidebarAdmin";
import styles from "./AdminDashboard.module.css";
import UserPanel from "@/components/admin/dashboard/views/users/panel/UserPanel";
import HospitalPanel from "@/components/admin/dashboard/views/hospitals/panel/HospitalPanel";
import EmergencyPanel from "@/components/admin/dashboard/views/emergency/EmergencyPanel";
import AssignmentPanel from "@/components/admin/dashboard/views/assignments/AssignmentPanel";
import ParamsPanel from "@/components/admin/dashboard/views/params/ParamsPanel";

export default function AdminDashboard() {
  const { activeSection } = useAdminContext();

  return (
    <div className={styles.layout}>
      <SidebarAdmin />
      <main className={styles.content}>
        {activeSection === "general" && <p>Panel general</p>}
        {activeSection === "users" && <UserPanel/>}
        {activeSection === "emergencies" && <EmergencyPanel/>}
        {activeSection === "assignments" && <AssignmentPanel/>}
        {activeSection === "hospitals" && <HospitalPanel/>}
        {activeSection === "params" && <ParamsPanel/>}
      </main>
    </div>
  );
}
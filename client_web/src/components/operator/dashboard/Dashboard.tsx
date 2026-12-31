"use client";

import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import NewEmergencyView from "@/components/operator/dashboard/views/new_emergency/NewEmergencyView";
import GoogleMap from "@/components/ui/maps/GoogleMap";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const { activeView } = useDashboardContext();

  return (
    <div className={styles.container}>
      {activeView === "NEW_EMERGENCY" && <NewEmergencyView />}
      <GoogleMap />
    </div>
  );
}

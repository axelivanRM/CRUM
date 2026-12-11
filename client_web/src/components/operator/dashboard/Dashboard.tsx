"use client";

import { useDashboardContext } from "@/contexts/operator/DashboardContext";
import GoogleMap from "@/components/ui/maps/GoogleMap";
import NewEmergencyView from "@/components/operator/dashboard/views/new_emergency/View";
import EmergencyView from "@/components/operator/dashboard/views/emergency/View";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const { isActive, emergencies } = useDashboardContext();

  return (
    <div className={styles.container}>
      <div className={styles.views}>
        <div className={styles.view} hidden={!isActive("new_emergency")}>
          <NewEmergencyView />
        </div>
        {emergencies.map((emergency) => (
          <div
            key={emergency.id}
            className={styles.view}
            hidden={!isActive(`emergency:${emergency.id}`)}
          >
            <EmergencyView emergency={emergency} />
          </div>
        ))}
      </div>
      <div className={styles.map}>
        <GoogleMap />
      </div>
    </div>
  );
}

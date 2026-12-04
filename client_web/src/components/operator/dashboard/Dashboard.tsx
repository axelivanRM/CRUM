import GoogleMap from "@/components/ui/maps/GoogleMap";
import NewEmergencyView from "@/components/operator/dashboard/views/new_emergency/View";
import EmergencyView from "@/components/operator/dashboard/views/emergency/View";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <div className={styles.views}>
        <div className={styles.view}>
          <NewEmergencyView />
        </div>
        <div className={styles.view}>
          <EmergencyView />
        </div>
      </div>
      <div className={styles.map}>
        <GoogleMap />
      </div>
    </div>
  );
}

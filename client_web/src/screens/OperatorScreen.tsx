import Dashboard from "@/components/operator/dashboard/Dashboard";
import Sidebar from "@/components/operator/sidebar/Sidebar";
import OperatorLayout from "@/layouts/operator/OperatorLayout";

export default function OperatorScreen() {
  return (
    <OperatorLayout>
      <Sidebar />
      <Dashboard />
    </OperatorLayout>
  );
}

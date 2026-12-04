import OperatorLayout from "@/layouts/operator/OperatorLayout";
import Sidebar from "@/components/operator/sidebar/Sidebar";
import Dashboard from "@/components/operator/dashboard/Dashboard";

export default function Home() {
  return (
    <OperatorLayout>
      <Sidebar />
      <Dashboard />
    </OperatorLayout>
  );
}

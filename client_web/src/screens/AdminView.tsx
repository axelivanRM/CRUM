import AdminLayout from "@/layouts/admin/AdminLayout";
import { AdminContextProvider } from "@/contexts/admin/AdminContext";
import AdminDashboard from "@/components/admin/dashboard/AdminDashboard";
export default function AdminView() {
  return (
    <AdminContextProvider>
      <AdminDashboard />
    </AdminContextProvider>
  );
}

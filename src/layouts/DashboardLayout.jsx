// layouts/DashboardLayout.jsx
import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import DashboardNavbar from "../components/Navbars/DashboardNavbar";
import DashboardSidebar from "../components/DashboardSidebar";

const DashboardLayout = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar user={user} />
      <div className="flex">
        <DashboardSidebar userRole={user?.role} />
        <main className="flex-1 ml-64 p-6 mt-20">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
// layouts/MainLayout.jsx
import { Outlet } from "react-router-dom";
import PublicNavbar from "../components/Navbars/PublicNavbar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PublicNavbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
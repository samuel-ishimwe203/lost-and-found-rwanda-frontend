// App.jsx

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";


/* ================= COMPONENTS ================= */
import Navbar from "./components/Navbar";
import QAChat from "./components/QAChat";

import MainLayout from "./layouts/MainLayout";
import DashboardLayout from "./layouts/DashboardLayout";

/* ================= AUTH PAGES ================= */
import Register from "./pages/Auth/Register";
import RegisterPolice from "./pages/Auth/RegisterPolice";
import Login from "./pages/Auth/Login";

/* ================= PUBLIC PAGES ================= */
import PublicHome from "./pages/PublicDashboard/PublicHome";
import AllPostings from "./pages/PublicDashboard/AllPostings";

/* ================= LOST DASHBOARD ================= */
import LostDashboardLayout from "./layouts/LostDashboardLayout";
import LostDashboardHome from "./pages/LostDashboard/LostDashboardHome";
import LostMyProfile from "./pages/LostDashboard/MyProfile";
import LostMyPostings from "./pages/LostDashboard/MyPostings";
import LostCreatePost from "./pages/LostDashboard/CreatePost";
import LostMessages from "./pages/LostDashboard/Messages";

/* ================= FOUND DASHBOARD ================= */
import FoundDashboardLayout from "./layouts/FoundDashboardLayout";
import FoundHome from "./pages/FoundDashboard/FoundHome";
import FoundMyProfile from "./pages/FoundDashboard/MyProfile";
import MyFoundItems from "./pages/FoundDashboard/MyFoundItems";
import PostFoundItem from "./pages/FoundDashboard/PostFoundItem";
import FoundMatches from "./pages/FoundDashboard/FoundMatches";
import Messages from "./pages/FoundDashboard/Messages";

/* ================= ADMIN DASHBOARD ================= */
import AdminDashboardLayout from "./layouts/AdminDashboardLayout";
import AdminHome from "./pages/AdminDashboard/AdminHome";
import SystemStats from "./pages/AdminDashboard/SystemStats";
import ManageItems from "./pages/AdminDashboard/ManageItems";
import ManageUsers from "./pages/AdminDashboard/ManageUsers";
import ManagePoliceRegistrations from "./pages/AdminDashboard/ManagePoliceRegistrations";
import Logs from "./pages/AdminDashboard/Logs";

/* ================= POLICE DASHBOARD ================= */
import PoliceDashboardLayout from "./layouts/PoliceDashboardLayout";
import PoliceHome from "./pages/PoliceDashboard/PoliceHome";
import PostOfficialDocument from "./pages/PoliceDashboard/PostOfficialDocument";
import ManageClaims from "./pages/PoliceDashboard/ManageClaims";
import ReturnedDocuments from "./pages/PoliceDashboard/ReturnedDocuments";

function AppRoutes() {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Routes with MainLayout */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<PublicHome />} />
        <Route path="/postings" element={<AllPostings />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register-police" element={<RegisterPolice />} />
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Protected Dashboard Routes */}
      <Route 
        path="/dashboard" 
        element={
          isAuthenticated ? <DashboardLayout /> : <Navigate to="/login" replace />
        }
      >
        {/* Common Routes - accessible by all authenticated users */}
        <Route path="messages" element={<Messages />} />

        {/* Role-specific Dashboard Home */}
        <Route index element={
          user?.role === 'loser' ? <LostHome /> :
          user?.role === 'finder' ? <FoundHome /> :
          user?.role === 'admin' ? <AdminHome /> :
          user?.role === 'police' ? <PoliceHome /> :
          <Navigate to="/" replace />
        } />

        {/* Loser Routes */}
        {user?.role === 'loser' && (
          <>
            <Route path="my-postings" element={<MyPostings />} />
            <Route path="create-post" element={<CreatePost />} />
          </>
        )}

        {/* Finder Routes */}
        {user?.role === 'finder' && (
          <>
            <Route path="my-found-items" element={<MyFoundItems />} />
            <Route path="post-found-item" element={<PostFoundItem />} />
            <Route path="matches" element={<FoundMatches />} />
          </>
        )}

        {/* Admin Routes */}
        {user?.role === 'admin' && (
          <>
            <Route path="system-stats" element={<SystemStats />} />
            <Route path="manage-items" element={<ManageItems />} />
            <Route path="manage-users" element={<ManageUsers />} />
            <Route path="manage-police-registrations" element={<ManagePoliceRegistrations />} />
            <Route path="logs" element={<Logs />} />
          </>
        )}

        {/* Police Routes */}
        {user?.role === 'police' && (
          <>
            <Route path="upload-document" element={<PostOfficialDocument />} />
            <Route path="manage-claims" element={<ManageClaims />} />
            <Route path="returned-documents" element={<ReturnedDocuments />} />
          </>
        )}
      </Route>

      {/* Catch all - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
      <QAChat />
    </Router>
  );
}
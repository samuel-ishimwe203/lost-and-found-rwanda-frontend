import { NavLink, useLocation } from "react-router-dom";
import { useEffect } from "react";
import {
  LayoutDashboard,
  User,
  ClipboardList,
  PlusCircle,
  Package,
  Search,
  Handshake,
  MessageSquare,
  FileText,
  Scale,
  CheckCircle,
  BarChart3,
  Users,
  Shield,
  Logs,
  ChevronRight,
  X
} from "lucide-react";

const DashboardSidebar = ({ userRole, unreadCount = 0, isOpen, isMobile, onClose }) => {
  const location = useLocation();

  // Close sidebar on route change for mobile
  useEffect(() => {
    if (isMobile) {
      onClose();
    }
  }, [location.pathname, isMobile, onClose]);

  const normalUserLinks = [
    { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/dashboard/profile", label: "Profile", icon: User },
    { to: "/dashboard/my-postings", label: "My Postings", icon: ClipboardList },
    { to: "/dashboard/create-post", label: "Report Lost Item", icon: PlusCircle },
    { to: "/dashboard/my-found-items", label: "My Found Items", icon: Package },
    { to: "/dashboard/post-found-item", label: "Report Found Item", icon: Search },
    { to: "/dashboard/matches", label: "Potential Matches", icon: Handshake },
    { to: "/dashboard/messages", label: "Messages", icon: MessageSquare, badge: unreadCount },
  ];

  const policeLinks = [
    { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
    { to: "/dashboard/profile", label: "Profile", icon: User },
    { to: "/dashboard/upload-document", label: "Upload Official Item", icon: FileText },
    { to: "/dashboard/manage-claims", label: "Manage Claims", icon: Scale },
    { to: "/dashboard/returned-documents", label: "Returned Items", icon: CheckCircle },
    { to: "/dashboard/messages", label: "Messages", icon: MessageSquare, badge: unreadCount },
  ];

  const adminLinks = [
    { to: "/dashboard", label: "System Overview", icon: LayoutDashboard, end: true },
    { to: "/dashboard/profile", label: "Profile", icon: User },
    { to: "/dashboard/system-stats", label: "Analytics", icon: BarChart3 },
    { to: "/dashboard/manage-items", label: "Database Management", icon: ClipboardList },
    { to: "/dashboard/manage-users", label: "User Management", icon: Users },
    { to: "/dashboard/manage-police-registrations", label: "Officer Approvals", icon: Shield },
    { to: "/dashboard/logs", label: "Audit Logs", icon: Logs },
    { to: "/dashboard/messages", label: "Support Inbox", icon: MessageSquare, badge: unreadCount },
  ];

  const getLinks = () => {
    switch (userRole) {
      case "admin": return adminLinks;
      case "police": return policeLinks;
      default: return normalUserLinks;
    }
  };

  const links = getLinks();

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 flex flex-col h-full bg-white border-r border-neutral-200
          transition-all duration-300 ease-in-out
          ${isMobile 
            ? `${isOpen ? 'translate-x-0' : '-translate-x-full'} w-72 shadow-2xl` 
            : 'lg:translate-x-0 w-72 translate-x-0'
          }
          ${!isMobile && 'lg:fixed lg:top-16 lg:h-[calc(100vh-4rem)]'}
        `}
        style={{ 
          top: isMobile ? 0 : '4rem',
          height: isMobile ? '100vh' : 'calc(100vh - 4rem)'
        }}
      >
        {/* Mobile Header */}
        {isMobile && (
          <div className="flex items-center justify-between p-4 border-b border-neutral-200 bg-white">
            <div className="flex items-center gap-2">
              <div className="bg-[var(--color-secondary-600)] p-1.5 rounded-lg">
                <ShieldCheck className="size-5 text-white" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-neutral-900">
                L&F <span className="text-[var(--color-secondary-600)]">Portal</span>
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-neutral-100 rounded-lg transition"
              aria-label="Close menu"
            >
              <X className="size-5 text-neutral-500" />
            </button>
          </div>
        )}

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-6 px-4 no-scrollbar">
          {/* Desktop Header */}
          {!isMobile && (
            <div className="mb-6 px-3">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
                Navigation Menu
              </p>
            </div>
          )}

          <nav className="space-y-1.5">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-[var(--color-secondary-50)] text-[var(--color-secondary-700)] shadow-sm"
                        : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                    }`
                  }
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon 
                      className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                        location.pathname === link.to ? "text-[var(--color-secondary-500)]" : ""
                      }`} 
                    />
                    <span className="text-[13px] font-bold tracking-tight truncate">{link.label}</span>
                  </div>

                  <div className="flex items-center shrink-0 ml-2">
                    {link.badge > 0 ? (
                      <span className="flex items-center justify-center bg-[var(--color-secondary-500)] text-white text-[10px] font-bold h-5 min-w-[20px] px-1.5 rounded-full ring-2 ring-white">
                        {link.badge > 9 ? '9+' : link.badge}
                      </span>
                    ) : (
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-40 transition-opacity" />
                    )}
                  </div>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Help & Support Card */}
        <div className="p-4 border-t border-neutral-100 bg-neutral-50/30">
          <div className="bg-white rounded-2xl p-4 border border-neutral-200 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-secondary-50)] rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            
            <p className="text-xs font-bold text-neutral-900 mb-1 relative z-10">Help & Support</p>
            <p className="text-[11px] text-neutral-500 mb-4 relative z-10 leading-relaxed">
              Need assistance with a dispute or claim?
            </p>
            
            <button 
              onClick={isMobile ? onClose : undefined}
              className="w-full py-2.5 px-3 bg-[var(--color-secondary-600)] text-white rounded-xl text-xs font-bold hover:bg-[var(--color-secondary-700)] transition-colors shadow-sm active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary-600)] focus:ring-offset-2"
            >
              Contact Admin
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
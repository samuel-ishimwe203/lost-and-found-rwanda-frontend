import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { 
  User, 
  LogOut, 
  Settings, 
  ChevronDown, 
  Bell, 
  LayoutDashboard,
  ShieldCheck,
  Check,
  Menu as MenuIcon,
  X
} from "lucide-react";

const DashboardNavbar = ({ user, toggleSidebar, sidebarOpen }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getRoleBadge = () => {
    const roles = {
      loser: { bg: "bg-white/10", text: "text-white", border: "border-white/20", label: "Lost Items" },
      finder: { bg: "bg-emerald-500/20", text: "text-emerald-100", border: "border-emerald-500/30", label: "Found Items" },
      admin: { bg: "bg-purple-500/20", text: "text-purple-100", border: "border-purple-500/30", label: "System Admin" },
      police: { bg: "bg-rose-500/20", text: "text-rose-100", border: "border-rose-500/30", label: "Police Officer" }
    };
    const role = roles[user?.role] || roles.loser;
    return (
      <span className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border backdrop-blur-md ${role.bg} ${role.text} ${role.border} uppercase tracking-wider`}>
        {role.label}
      </span>
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-[var(--color-secondary-600)] shadow-lg border-b border-[var(--color-secondary-700)]">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Left Side */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label={sidebarOpen ? "Close menu" : "Open menu"}
            >
              {sidebarOpen ? <X className="size-5" /> : <MenuIcon className="size-5" />}
            </button>

            <Link to="/dashboard" className="flex items-center gap-2 group transition-colors">
              <div className="bg-white p-1.5 rounded-lg shadow-sm group-hover:bg-neutral-50 transition">
                <ShieldCheck className="size-5 text-[var(--color-secondary-600)]" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                L&F <span className="hidden xs:inline text-[var(--color-secondary-200)]">Portal</span>
              </span>
            </Link>
            
            {/* Divider - hidden on mobile */}
            <div className="h-4 w-px bg-white/20 mx-1 hidden sm:block" />
            
            {/* Role Badge - hidden on mobile */}
            {getRoleBadge()}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
            
            {/* Notification Dropdown */}
            <Menu as="div" className="relative">
              <Menu.Button className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition relative focus:outline-none focus:ring-2 focus:ring-white/50">
                <Bell className="size-5" />
                <span className="absolute top-2 right-2 size-2 bg-rose-500 rounded-full border-2 border-[var(--color-secondary-600)]" />
              </Menu.Button>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-72 sm:w-80 origin-top-right bg-white rounded-2xl shadow-2xl focus:outline-none overflow-hidden ring-1 ring-black/5">
                  <div className="px-4 py-3 bg-neutral-50 border-b border-neutral-100 flex justify-between items-center">
                    <p className="text-sm font-bold text-neutral-900">Notifications</p>
                    <button className="text-[11px] font-bold text-[var(--color-secondary-600)] hover:text-[var(--color-secondary-700)]">
                      Mark all as read
                    </button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {[1, 2, 3].map((i) => (
                      <Menu.Item key={i}>
                        {({ active }) => (
                          <div className={`px-4 py-3 flex gap-3 transition ${active ? 'bg-neutral-50' : ''} border-b border-neutral-50 last:border-0 cursor-pointer`}>
                            <div className="size-8 rounded-full bg-[var(--color-secondary-50)] flex items-center justify-center shrink-0">
                              <Check className="size-4 text-[var(--color-secondary-600)]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-neutral-800 truncate">Item Match Found!</p>
                              <p className="text-[11px] text-neutral-500 leading-tight mt-0.5 line-clamp-2">
                                A new item matches your "Black Wallet" posting.
                              </p>
                              <p className="text-[10px] text-neutral-400 mt-1 uppercase font-medium">2 mins ago</p>
                            </div>
                          </div>
                        )}
                      </Menu.Item>
                    ))}
                  </div>
                  <Link 
                    to="/dashboard/notifications" 
                    className="block py-3 text-center text-xs font-bold text-neutral-500 hover:bg-neutral-50 border-t border-neutral-100"
                  >
                    View all notifications
                  </Link>
                </Menu.Items>
              </Transition>
            </Menu>

            {/* Profile Dropdown */}
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center gap-1 sm:gap-2 p-1 rounded-full hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-white/50">
                <div className="size-8 sm:size-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold overflow-hidden backdrop-blur-sm">
                  {user?.profile_image ? (
                    <img src={user.profile_image} alt="Profile" className="size-full object-cover" />
                  ) : (
                    user?.full_name?.charAt(0) || "U"
                  )}
                </div>
                <div className="hidden md:block text-left mr-1">
                  <p className="text-sm font-bold text-white leading-none truncate max-w-[120px]">
                    {user?.full_name}
                  </p>
                  <p className="text-[11px] font-medium text-white/70 mt-1 uppercase tracking-tight">
                    {user?.role}
                  </p>
                </div>
                <ChevronDown className="hidden sm:block size-4 text-white/50" aria-hidden="true" />
              </Menu.Button>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right bg-white divide-y divide-neutral-100 rounded-2xl shadow-2xl focus:outline-none overflow-hidden ring-1 ring-black/5">
                  <div className="px-4 py-3 bg-neutral-50/50">
                    <p className="text-xs font-semibold text-neutral-400 uppercase">Signed in as</p>
                    <p className="text-sm font-bold text-neutral-900 truncate">{user?.email}</p>
                  </div>

                  <div className="p-1.5">
                    <Menu.Item>
                      {({ active }) => (
                        <Link
                          to="/dashboard"
                          className={`${
                            active ? "bg-[var(--color-secondary-50)] text-[var(--color-secondary-700)]" : "text-neutral-600"
                          } group flex items-center gap-3 w-full px-3 py-2.5 text-[13px] font-bold rounded-xl transition`}
                        >
                          <LayoutDashboard className={`size-4 ${active ? "text-[var(--color-secondary-600)]" : "opacity-70"}`} />
                          Dashboard
                        </Link>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <Link
                          to="/dashboard/profile"
                          className={`${
                            active ? "bg-[var(--color-secondary-50)] text-[var(--color-secondary-700)]" : "text-neutral-600"
                          } group flex items-center gap-3 w-full px-3 py-2.5 text-[13px] font-bold rounded-xl transition`}
                        >
                          <User className={`size-4 ${active ? "text-[var(--color-secondary-600)]" : "opacity-70"}`} />
                          Your Profile
                        </Link>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          className={`${
                            active ? "bg-[var(--color-secondary-50)] text-[var(--color-secondary-700)]" : "text-neutral-600"
                          } group flex items-center gap-3 w-full px-3 py-2.5 text-[13px] font-bold rounded-xl transition`}
                        >
                          <Settings className={`size-4 ${active ? "text-[var(--color-secondary-600)]" : "opacity-70"}`} />
                          Settings
                        </button>
                      )}
                    </Menu.Item>
                  </div>

                  <div className="p-1.5">
                    <Menu.Item>
                      {({ active }) => (
                        <button
                          onClick={handleLogout}
                          className={`${
                            active ? "bg-rose-50 text-rose-600" : "text-rose-500"
                          } group flex items-center gap-3 w-full px-3 py-2.5 text-[13px] font-bold rounded-xl transition`}
                        >
                          <LogOut className="size-4 opacity-70" />
                          Sign out
                        </button>
                      )}
                    </Menu.Item>
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;
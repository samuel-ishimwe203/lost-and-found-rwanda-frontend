import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { 
  Search, 
  LogOut, 
  Globe,
  Bell,
  MessageSquare,
  Settings,
  ChevronDown,
  Check,
  Menu as MenuIcon,
  X,
  ShieldCheck
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import AuthModal from "../AuthModal";
import SearchModal from "../SearchModal";
import logo from "../../assets/logo.png";

export default function PublicNavbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [currentLang, setCurrentLang] = useState("English");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ================= MODAL STATES =================
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [searchOpen, setSearchOpen] = useState(false);

  const languages = ["English", "Kinyarwanda", "Français"];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // ================= DASHBOARD LINKS BY ROLE =================
  const roleLinks = {
    loser: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "My Postings", to: "/dashboard/my-postings" },
      { label: "Create Post", to: "/dashboard/create-post" },
    ],
    finder: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "My Found Items", to: "/dashboard/my-found-items" },
      { label: "Post Found Item", to: "/dashboard/post-found-item" },
    ],
    admin: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "Manage Users", to: "/dashboard/manage-users" },
      { label: "System Logs", to: "/dashboard/logs" },
    ],
    police: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "Upload ID", to: "/dashboard/upload-document" },
      { label: "Claims", to: "/dashboard/manage-claims" },
    ],
  };

  const menuLinks = roleLinks[user?.role] || [];
  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="bg-white border-b-2 border-primary-500 sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex justify-between items-center h-16 md:h-20">
            
            {/* 1. BRAND LOGO ONLY (No redundant text) */}
            <Link to="/" className="shrink-0 hover:opacity-90 transition-opacity">
              <img 
                src={logo} 
                alt="Lost & Found Rwanda" 
                className="h-10 md:h-14 w-auto object-contain" 
              />
            </Link>

            {/* 2. DESKTOP NAVIGATION */}
            <div className="hidden lg:flex items-center gap-2 mx-4">
              <Link to="/" className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${isActive('/') ? 'bg-secondary-50 text-secondary-600' : 'text-neutral-600 hover:bg-neutral-50'}`}>
                Home
              </Link>
              <Link to="/postings" className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${isActive('/postings') ? 'bg-secondary-50 text-secondary-600' : 'text-neutral-600 hover:bg-neutral-50'}`}>
                Browse Items
              </Link>
              <Link to="/how-it-works" className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${isActive('/how-it-works') ? 'bg-secondary-50 text-secondary-600' : 'text-neutral-600 hover:bg-neutral-50'}`}>
                How it Works
              </Link>

              {isAuthenticated && (
                <>
                  <div className="w-px h-6 bg-neutral-200 mx-2" />
                  {menuLinks.map((link) => (
                    <Link 
                      key={link.to} 
                      to={link.to} 
                      className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${isActive(link.to) ? 'bg-primary-50 text-primary-600' : 'text-neutral-600 hover:bg-neutral-50'}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </>
              )}
            </div>

            {/* 3. RIGHT ACTIONS */}
            <div className="flex items-center gap-2 md:gap-3">
              
              {/* Language Selector */}
              <Menu as="div" className="relative hidden xl:block">
                <MenuButton className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-bold text-neutral-500 hover:bg-neutral-50 transition border border-transparent hover:border-neutral-200">
                  <Globe className="size-4" />
                  {currentLang}
                  <ChevronDown className="size-3" />
                </MenuButton>
                <MenuItems transition className="absolute right-0 mt-3 w-40 origin-top-right rounded-2xl bg-white p-2 shadow-xl border border-neutral-100 transition focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0">
                  {languages.map((lang) => (
                    <MenuItem key={lang}>
                      <button onClick={() => setCurrentLang(lang)} className="flex w-full items-center justify-between px-3 py-2 text-xs font-bold text-neutral-700 hover:bg-neutral-50 rounded-xl transition">
                        {lang}
                        {currentLang === lang && <Check className="size-3 text-primary-500" />}
                      </button>
                    </MenuItem>
                  ))}
                </MenuItems>
              </Menu>

              <button onClick={() => setSearchOpen(true)} className="p-2.5 text-neutral-500 hover:bg-neutral-50 rounded-full transition">
                <Search className="size-5" />
              </button>

              {!isAuthenticated ? (
                <div className="hidden lg:flex items-center gap-3">
                  <button onClick={() => { setAuthMode("login"); setAuthOpen(true); }} className="text-sm font-bold text-neutral-700 hover:text-primary-500 transition px-2">
                    Log in
                  </button>
                  <button onClick={() => { setAuthMode("register"); setAuthOpen(true); }} className="bg-secondary-500 text-white px-6 py-2.5 text-sm font-bold rounded-full hover:bg-secondary-600 shadow-lg shadow-secondary-500/20 transition-all active:scale-95">
                    Sign up
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="hidden sm:flex items-center gap-1">
                    <button className="p-2.5 text-neutral-400 hover:text-secondary-500 hover:bg-secondary-50 rounded-full transition relative">
                      <MessageSquare className="size-5" />
                      <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full border-2 border-white"></span>
                    </button>
                  </div>

                  <Menu as="div" className="relative ml-2">
                    <MenuButton className="flex items-center p-0.5 rounded-full border-2 border-transparent hover:border-secondary-200 transition focus:outline-none">
                      <div className="bg-secondary-100 rounded-full size-9 md:size-10 flex items-center justify-center text-secondary-700 font-bold text-sm">
                        {user?.full_name?.charAt(0).toUpperCase() || "U"}
                      </div>
                    </MenuButton>

                    <MenuItems transition className="absolute right-0 mt-4 w-64 origin-top-right rounded-[1.5rem] bg-white p-2 shadow-2xl border border-neutral-100 transition focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0">
                      <div className="px-4 py-4 mb-2 bg-neutral-50 rounded-2xl">
                        <div className="flex items-center gap-2 mb-1">
                          <ShieldCheck className="size-3 text-secondary-500" />
                          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{user?.role} Profile</p>
                        </div>
                        <p className="text-sm font-bold text-secondary-900 truncate">{user?.full_name}</p>
                        <p className="text-xs text-neutral-500 truncate">{user?.email}</p>
                      </div>
                      <MenuItem>
                        <Link to="/dashboard/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-neutral-700 hover:bg-neutral-50 rounded-xl transition">
                          <Settings className="size-4 text-neutral-400" />
                          Settings
                        </Link>
                      </MenuItem>
                      <div className="my-1 h-px bg-neutral-100" />
                      <MenuItem>
                        <button onClick={logout} className="flex w-full items-center gap-3 px-4 py-3 text-sm font-bold text-primary-500 hover:bg-primary-50 rounded-xl transition">
                          <LogOut className="size-4" />
                          Log out
                        </button>
                      </MenuItem>
                    </MenuItems>
                  </Menu>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-neutral-600 hover:bg-neutral-50 rounded-xl transition"
              >
                {mobileMenuOpen ? <X className="size-6" /> : <MenuIcon className="size-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE OVERLAY MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-neutral-100 fixed inset-0 top-16 z-40 overflow-y-auto">
            <div className="flex flex-col p-6 space-y-2">
              <Link to="/" className={`px-4 py-3 rounded-xl text-lg font-bold ${isActive('/') ? 'bg-secondary-50 text-secondary-600' : 'text-neutral-700'}`}>
                Home
              </Link>
              <Link to="/postings" className={`px-4 py-3 rounded-xl text-lg font-bold ${isActive('/postings') ? 'bg-secondary-50 text-secondary-600' : 'text-neutral-700'}`}>
                Browse Items
              </Link>
              <Link to="/how-it-works" className={`px-4 py-3 rounded-xl text-lg font-bold ${isActive('/how-it-works') ? 'bg-secondary-50 text-secondary-600' : 'text-neutral-700'}`}>
                How it Works
              </Link>
              
              {isAuthenticated && menuLinks.length > 0 && (
                <div className="pt-6 mt-4 border-t border-neutral-100">
                  <p className="px-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">My Workspace</p>
                  {menuLinks.map((link) => (
                    <Link key={link.to} to={link.to} className="block px-4 py-3 rounded-xl text-lg font-bold text-neutral-700">
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}

              <div className="pt-8 flex flex-col gap-3">
                {!isAuthenticated ? (
                  <>
                    <button onClick={() => { setAuthOpen(true); setAuthMode("login"); }} className="w-full py-4 rounded-2xl bg-secondary-500 text-white font-bold text-lg shadow-xl shadow-secondary-500/20">
                      Login to Account
                    </button>
                    <button onClick={() => { setAuthOpen(true); setAuthMode("register"); }} className="w-full py-4 rounded-2xl border-2 border-neutral-200 text-neutral-700 font-bold text-lg">
                      Create New Account
                    </button>
                  </>
                ) : (
                  <button onClick={logout} className="w-full py-4 rounded-2xl bg-primary-50 text-primary-500 font-bold text-lg flex items-center justify-center gap-2">
                    <LogOut className="size-5" />
                    Sign Out
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      <AuthModal isOpen={authOpen} mode={authMode} onClose={() => setAuthOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
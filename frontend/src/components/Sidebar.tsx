import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Dumbbell,
  Moon,
  Brain,
  Zap,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";

// --- Interfaces ---

interface NavItem {
  key: string;
  icon: LucideIcon;
  path: string;
}

// --- Component ---

const Sidebar = (): JSX.Element => {
  const { logout, user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const handleLogout = (): void => {
    logout();
    navigate("/auth/login");
  };

  const navItems: NavItem[] = [
    { key: "dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { key: "workouts", icon: Activity, path: "/workouts" },
    { key: "training", icon: Dumbbell, path: "/training" },
    { key: "sleep", icon: Moon, path: "/sleep" },
    { key: "focus", icon: Brain, path: "/focus" },
    { key: "reaction", icon: Zap, path: "/reaction" },
  ];

  return (
    <div className="app-shell">
      <div className="app-shell__mobile-bar d-md-none">
        <div className="container-fluid px-3">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-2 gap-sm-3">
              <div className="app-shell__brand-mark app-shell__brand-mark--compact">
                <Activity className="app-shell__brand-icon app-shell__brand-icon--compact" />
              </div>
              <span className="app-shell__brand-text">PerformanceLab</span>
            </div>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="btn app-shell__menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <div className="container-fluid app-shell__frame px-0">
        <div className="row g-0 flex-nowrap app-shell__row">
          <aside
            className={`col-auto app-shell__sidebar${mobileMenuOpen ? " app-shell__sidebar--open" : ""}`}>
            <div className="app-shell__sidebar-surface d-flex flex-column">
              <div className="app-shell__sidebar-header d-none d-md-flex align-items-center gap-3">
                <div className="app-shell__brand-mark">
                  <Activity className="app-shell__brand-icon" />
                </div>
                <span className="app-shell__brand-text">PerformanceLab</span>
              </div>

              <nav className="app-shell__nav flex-grow-1 overflow-auto">
                <div className="d-grid gap-1">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `app-shell__nav-link d-flex align-items-center${isActive ? " app-shell__nav-link--active" : ""}`
                      }>
                      <item.icon className="app-shell__nav-icon" />
                      <span>{t(`sidebar.nav.${item.key}`)}</span>
                    </NavLink>
                  ))}
                </div>
              </nav>

              <div className="app-shell__sidebar-footer">
                <div className="app-shell__profile d-flex align-items-center">
                  <div className="app-shell__avatar">
                    {user?.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="app-shell__profile-copy">
                    <p className="app-shell__profile-name">{user?.username}</p>
                    <p className="app-shell__profile-email">{user?.email}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn app-shell__logout d-flex w-100 align-items-center justify-content-center">
                  <LogOut className="app-shell__logout-icon" />
                  {t("sidebar.signOut")}
                </button>
              </div>
            </div>
          </aside>

          <div className="col app-shell__content-column">
            <main className="app-shell__main">
              <div className="container-fluid app-shell__content-wrapper animate-fade-in">
                <Outlet />
              </div>
            </main>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="app-shell__overlay d-md-none"
          onClick={() => setMobileMenuOpen(false)}></div>
      )}
    </div>
  );
};

export default Sidebar;

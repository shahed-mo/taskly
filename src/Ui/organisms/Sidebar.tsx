
import { useState } from "react";
import { NavLink } from "react-router";

import LogoIcon from "../../icon/Container.svg?react";
import FolderIcon from "../../icon/folder.svg?react";
import ChartIcon from "../../icon/chart.svg?react";
import ChevronLeftIcon from "../../icon/ChevronLeftIcon.svg?react";
import ChevronRightIcon from "../../icon/ChevronRightIcon.svg?react";
import LogoutIcon from "../../icon/logout.svg?react";
import ActiveProjectLinks from "../molecules/ActiveProjectLinks";
import { useAuth } from "../../features/auth/hooks/useAuth";

const navItems = [
  { to: "/project", label: "Project", icon: FolderIcon },
  { to: "/statistics", label: "My Statistics", icon: ChartIcon },
];

type SidebarProps = {
  isOpen?: boolean;
  onClose?: () => void;
};

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const { signOut, isSigningOut } = useAuth();

  const [collapsed, setCollapsed] = useState(false);
  const isCollapsed = collapsed && !isOpen;

  const handleLogout = async () => {
    if (isSigningOut) return;

    await signOut();
  };

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50 flex w-full flex-col
        bg-palette-003 transition-all duration-300
        lg:static lg:translate-x-0 lg:shrink-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        ${isCollapsed ? "lg:w-16" : "lg:w-64"}
      `}
    >
      {/* Logo */}
      <div
        className={`flex h-16 items-center gap-2 ${
          isCollapsed ? "justify-center" : "px-5"
        }`}
      >
        <LogoIcon className="size-5 text-primary-dark" />

        {!isCollapsed && (
          <h1 className="text-lg font-bold tracking-wide text-primary-dark">
            TASKLY
          </h1>
        )}
      </div>

      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute right-4 top-5 text-primary-dark lg:hidden"
      >
        ✕
      </button>

      {/* Navigation + Active Project */}
      <div className="flex min-h-0 flex-1 flex-col px-3">
        <nav className="mt-4 flex flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              title={isCollapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md py-2 text-sm font-medium text-primary-dark transition-colors ${
                  isActive ? "bg-white shadow-sm" : "hover:bg-white/60"
                } ${isCollapsed ? "justify-center" : "px-3"}`
              }
            >
              <Icon className="size-4 shrink-0" />
              {!isCollapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        <ActiveProjectLinks collapsed={isCollapsed} onSelect={onClose} />
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-1 border-t border-gray-200 px-3 py-4">
        {/* Collapse */}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          title={isCollapsed ? "Expand" : undefined}
          className={`hidden items-center gap-3 rounded-md py-2 text-sm font-medium text-primary-dark hover:bg-white/60 lg:flex ${
            isCollapsed ? "justify-center" : "px-3"
          }`}
        >
          {isCollapsed ? (
            <ChevronRightIcon className="size-4 shrink-0" />
          ) : (
            <>
              <ChevronLeftIcon className="size-4 shrink-0" />
              <span>Collapse</span>
            </>
          )}
        </button>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          disabled={isSigningOut}
          title={isCollapsed ? "Logout" : undefined}
          aria-label="Logout"
          className={`flex items-center gap-3 rounded-md py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 ${
            isCollapsed ? "justify-center" : "px-3"
          }`}
        >
          <LogoutIcon className="size-4 shrink-0" aria-hidden="true" />

          {!isCollapsed && (
            <span>{isSigningOut ? "Logging out..." : "Logout"}</span>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

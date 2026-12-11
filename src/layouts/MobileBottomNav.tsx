
import { NavLink } from "react-router";
import { useActiveProject } from "../features/projects/context/useActiveProject";

import FolderIcon from "../icon/folder.svg?react";
import EpicsIcon from "../icon/epics.svg?react";
import TasksIcon from "../icon/tasks.svg?react";
import MembersIcon from "../icon/members.svg?react";
import DetailsIcon from "../icon/details.svg?react";

const MobileBottomNav = () => {
  const { activeProject } = useActiveProject();
  const id = activeProject?.id;

  const items = [
    { to: id ? `/project/${id}/epics` : null, label: "Epics", icon: EpicsIcon, end: false },
    { to: id ? `/project/${id}/tasks` : null, label: "Tasks", icon: TasksIcon, end: false },
    { to: "/project", label: "Projects", icon: FolderIcon, end: true },
    { to: id ? `/project/${id}/members` : null, label: "Members", icon: MembersIcon, end: false },
    { to: id ? `/project/${id}/edit` : null, label: "Details", icon: DetailsIcon, end: false },
  ];

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center border-t border-[#C3C6D6]/20 bg-palette-003 lg:hidden"
    >
      {items.map(({ to, label, icon: Icon, end }) =>
        to ? (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-1 text-[10px] ${
                isActive ? "font-semibold text-primary-dark" : "font-medium text-palette-012"
              }`
            }
          >
            <Icon aria-hidden="true" className="size-5" />
            <span>{label}</span>
          </NavLink>
        ) : (
          <span
            key={label}
            aria-disabled="true"
            className="flex flex-1 cursor-not-allowed flex-col items-center justify-center gap-1 text-[10px] font-medium text-palette-012 opacity-40"
          >
            <Icon aria-hidden="true" className="size-5" />
            <span>{label}</span>
          </span>
        ),
      )}
    </nav>
  );
};

export default MobileBottomNav;

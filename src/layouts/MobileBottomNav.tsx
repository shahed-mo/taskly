import { NavLink } from "react-router";

import FolderIcon from "../icon/folder.svg?react";
import EpicsIcon from "../icon/epics.svg?react";
import TasksIcon from "../icon/tasks.svg?react";
import MembersIcon from "../icon/members.svg?react";
import DetailsIcon from "../icon/details.svg?react";

const projectsItem = { to: "/project", label: "Projects", icon: FolderIcon };

const activeProjectItems = [
  { to: "/project/active/epics", label: "Epics", icon: EpicsIcon },
  { to: "/project/active/tasks", label: "Tasks", icon: TasksIcon },
  projectsItem,
  { to: "/project/active/members", label: "Members", icon: MembersIcon },
  { to: "/project/active/details", label: "Details", icon: DetailsIcon },
];

type Props = {
  hasActiveProject?: boolean;
};

const MobileBottomNav = ({ hasActiveProject = false }: Props) => {
  const items = hasActiveProject ? activeProjectItems : [projectsItem];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center border-t border-black/5 bg-palette-003 lg:hidden">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center justify-center gap-1 text-[10px] ${
              isActive
                ? "font-semibold text-primary-dark"
                : "font-medium text-gray-500"
            }`
          }
        >
          <Icon className="size-5" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default MobileBottomNav;
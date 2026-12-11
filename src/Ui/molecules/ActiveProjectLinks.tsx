
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router";

import ProjectIcon from "../../icon/project.svg?react";
import ChevronUpIcon from "../../icon/chevron-up.svg?react";
import EpicsIcon from "../../icon/epics.svg?react";
import TasksIcon from "../../icon/tasks.svg?react";
import MembersIcon from "../../icon/members.svg?react";
import DetailsIcon from "../../icon/details.svg?react";
import { useActiveProject } from "../../features/projects/context/useActiveProject";

type Props = {
  collapsed: boolean;
  onSelect?: () => void;
};

type LinksProps = {
  onSelect?: () => void;
  id?: string;
  projectId: string;
};

const Links = ({ onSelect, id, projectId }: LinksProps) => {
  const projectLinks = [
    { to: `/project/${projectId}/epics`, label: "Epics", icon: EpicsIcon },
    { to: `/project/${projectId}/tasks`, label: "Tasks", icon: TasksIcon },
    { to: `/project/${projectId}/members`, label: "Members", icon: MembersIcon },
    { to: `/project/${projectId}/edit`, label: "Details", icon: DetailsIcon },
  ];

  return (
    <ul
      id={id}
      className="flex flex-col gap-1"
      aria-label="Active project navigation"
    >
      {projectLinks.map(({ to, label, icon: Icon }) => (
        <li key={to}>
          <NavLink
            to={to}
            onClick={onSelect}
            className={({ isActive }) =>
              `flex h-11 items-center gap-3 rounded-full px-4 text-sm font-medium text-primary-dark transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                isActive ? "bg-indigo-50" : "hover:bg-indigo-50/60"
              }`
            }
          >
            <Icon
              className="size-[18px] shrink-0"
              aria-hidden="true"
              focusable="false"
            />
            <span>{label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

const ActiveProjectLinks = ({ collapsed, onSelect }: Props) => {
  const [open, setOpen] = useState(true);
  const [popupOpen, setPopupOpen] = useState(false);
  const { activeProject } = useActiveProject();
  const projectId = activeProject?.id;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const popupButtonRef = useRef<HTMLButtonElement>(null);

  const popupId = "active-project-popup";
  const accordionId = "active-project-accordion";

  useEffect(() => {
    if (!popupOpen || !collapsed) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setPopupOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPopupOpen(false);
        popupButtonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [popupOpen, collapsed]);

  return (
    <div className="flex w-full flex-col gap-2.5 pt-3">
      <hr className="border-gray-200" />

      {projectId && (
        <>
          {collapsed ? (
            <div ref={wrapperRef} className="relative">
              <button
                ref={popupButtonRef}
                type="button"
                onClick={() => setPopupOpen((prev) => !prev)}
                aria-label="Active project links"
                aria-expanded={popupOpen}
                aria-controls={popupId}
                className="flex h-[46px] w-full items-center justify-center rounded-md bg-indigo-100 text-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <ProjectIcon
                  className="size-[18px]"
                  aria-hidden="true"
                  focusable="false"
                />
              </button>

              {popupOpen && (
                <div
                  id={popupId}
                  className="absolute left-full top-0 z-50 ml-2 w-48 rounded-lg bg-white p-2 shadow-lg ring-1 ring-black/10"
                >
                  <Links
                    projectId={projectId}
                    onSelect={() => {
                      setPopupOpen(false);
                      onSelect?.();
                    }}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-hidden rounded-md bg-[#f9f9ff]">
              <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-controls={accordionId}
                className="flex h-[46px] w-full items-center gap-3 bg-indigo-100 px-3 text-sm font-semibold text-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <ProjectIcon
                  className="size-[18px] shrink-0"
                  aria-hidden="true"
                  focusable="false"
                />

                <span className="min-w-0 flex-1 truncate text-left">
                  {activeProject?.name || "Active Project"}
                </span>

                <ChevronUpIcon
                  className={`size-4 shrink-0 transition-transform ${
                    open ? "" : "rotate-180"
                  }`}
                  aria-hidden="true"
                  focusable="false"
                />
              </button>

              {open && (
                <div id={accordionId} className="px-2 py-1">
                  <Links projectId={projectId} onSelect={onSelect} />
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ActiveProjectLinks;

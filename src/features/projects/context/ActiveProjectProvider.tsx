
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useMatch } from "react-router";
import { ActiveProjectContext, type ActiveProject } from "./ActiveProjectContext";

const STORAGE_KEY = "activeProject";

const readStored = (): ActiveProject => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ActiveProject) : null;
  } catch {
    return null;
  }
};

export const ActiveProjectProvider = ({ children }: { children: ReactNode }) => {
  const [storedProject, setStoredProject] = useState<ActiveProject>(readStored);

  const match = useMatch("/project/:projectId/*");
  const routeId = match?.params.projectId;

  const activeProject = useMemo(() => {
    if (!routeId || routeId === "add") return null;

    return storedProject?.id === routeId
      ? storedProject
      : { id: routeId };
  }, [routeId, storedProject]);

  useEffect(() => {
    try {
      if (activeProject) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(activeProject));
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* ignore */
    }
  }, [activeProject]);

  return (
    <ActiveProjectContext.Provider
      value={{ activeProject, setActiveProject: setStoredProject }}
    >
      {children}
    </ActiveProjectContext.Provider>
  );
};

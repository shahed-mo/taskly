
import { createContext } from "react";

export type ActiveProject = { id: string; name?: string } | null;

type ActiveProjectContextValue = {
  activeProject: ActiveProject;
  setActiveProject: (project: ActiveProject) => void;
};

export const ActiveProjectContext = createContext<ActiveProjectContextValue | null>(null);

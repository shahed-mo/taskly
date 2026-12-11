
import { useContext } from "react";
import { ActiveProjectContext } from "./ActiveProjectContext";

export const useActiveProject = () => {
  const ctx = useContext(ActiveProjectContext);

  if (!ctx) throw new Error("useActiveProject must be used inside ActiveProjectProvider");

  return ctx;
};

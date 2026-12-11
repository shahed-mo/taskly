import { useState } from "react";
import ProjectCard from "./ProjectCard";
import AddProjectCard from "./AddProjectCard";
import AddProjectFab from "./AddProjectFab";
import Pagination from "../../../Ui/molecules/Pagination";
import type { Project } from "../services/projectService";

type ProjectsListProps = {
  projects: Project[];
};

// 5 projects + the "Add Project" card = 6 cells per page (3 x 2 grid)
const PROJECTS_PER_PAGE = 5;

// DD MMM YYYY, e.g. 12 Oct 2025 (en-US keeps "Sep", en-GB would give "Sept")
const formatDate = (date: string) => {
    const value = new Date(date);

    if (Number.isNaN(value.getTime())) {
        return "";
    }

    const parts = new Intl.DateTimeFormat("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).formatToParts(value);

    const get = (type: string) =>
        parts.find((part) => part.type === type)?.value ?? "";

    return `${get("day")} ${get("month")} ${get("year")}`;
};

const ProjectsList = ({ projects }: ProjectsListProps) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);

  const firstIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const lastIndex = currentPage * PROJECTS_PER_PAGE;

  return (
    <div className="flex flex-col gap-10 pb-16 md:pb-0">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const isOnCurrentPage = index >= firstIndex && index < lastIndex;

          // Mobile shows every project (no pagination there);
          // from md up only the cards of the current page are shown
          return (
            <div
              key={project.id}
              className={isOnCurrentPage ? "contents" : "contents md:hidden"}
            >
              <ProjectCard
                id={project.id}
                name={project.name}
                description={project.description}
                createdAt={formatDate(project.created_at)}
              />
            </div>
          );
        })}

        <AddProjectCard />
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      <AddProjectFab />
    </div>
  );
};

export default ProjectsList;
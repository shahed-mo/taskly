import { Link } from "react-router";
import Epic from "../../../icon/epics.svg?react";
import Task from "../../../icon/tasks.svg?react";
import Member from "../../../icon/members.svg?react";
import Folder from "../../../icon/folder.svg?react";
import { useActiveProject } from "../context/useActiveProject";

const projectDetails = [
    { id: 1, label: "Epics", Icon: Epic },
    { id: 2, label: "Tasks", Icon: Task },
    { id: 3, label: "Members", Icon: Member },
    { id: 4, label: "Edit", Icon: Folder },
];

type ProjectCardProps = {
    id: string;
    name: string;
    description: string;
    createdAt: string;
};

const ProjectCard = ({
    id,
    name,
    description,
    createdAt,
}: ProjectCardProps) => {
    const { setActiveProject } = useActiveProject();
    return (
        <article className="relative flex min-h-[220px] w-full min-w-0 flex-col gap-4 rounded-lg border border-palette-041/20 bg-background-card p-6 transition-shadow hover:shadow-md focus-within:ring-2 focus-within:ring-primary-action">
            <div className="flex flex-col gap-2">
                <h3 className="line-clamp-2 break-words text-h3-2 text-primary-dark">
                    {/* Stretched link: the whole card is clickable */}
                    <Link
                        to={`/project/${id}/epics`}
                        onClick={() => setActiveProject({ id, name })}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                        {name}
                    </Link>
                </h3>

                <p className="line-clamp-3 break-words text-body-md-2 text-secondary">
                    {description}
                </p>

                <div className="flex flex-row justify-between pt-4">
                    {projectDetails.map(({ id: detailId, label, Icon }) => (
                        <div key={detailId} className="flex flex-row items-center gap-1">
                            <Icon
                                className="h-[18px] w-[20px] shrink-0 text-primary-dark"
                                aria-hidden="true"
                            />
                            <span className="text-sm font-semibold leading-5 text-primary-dark">
                                {label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex h-fit w-full flex-row justify-between border-t border-palette-041/10 pt-4">
                <span className="text-caption leading-4 text-palette-007">CREATED AT</span>
                <span className="text-body-md-2 leading-5 text-palette-001">{createdAt}</span>
            </div>
        </article>
    );
};

export default ProjectCard;
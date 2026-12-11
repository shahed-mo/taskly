import { Link } from "react-router";
import AddIcon from "../../../icon/Add.svg?react";

const AddProjectCard = () => {
    return (
        <Link
            to="/project/add"
            className="hidden min-h-[220px] w-full flex-col md:flex items-center justify-center gap-3 rounded-lg border-2 border-dashed border-palette-041/30 bg-background-card p-6 text-palette-001 transition-colors hover:border-primary-action hover:bg-palette-003 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-action"
        >
            <AddIcon aria-hidden="true" className="size-5 text-primary-dark" />

            <span className="text-caption font-semibold uppercase tracking-wide">
                Add Project
            </span>
        </Link>
    );
};

export default AddProjectCard;
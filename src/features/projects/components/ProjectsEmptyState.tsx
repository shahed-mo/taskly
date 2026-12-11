import PrimaryButton from "../../auth/components/PrimaryButton";
import CompassIcon from "../../../icon/cut.svg?react";
import LayersIcon from "../../../icon/layer.svg?react";
import RulerIcon from "../../../icon/rectangle.svg?react";

type ProjectsEmptyStateProps = {
    onCreate: () => void;
};

// Shadow values taken from the "Center Icon with tonal depth" layer in Figma
const TILE_SHADOW =
    "shadow-[0_8px_10px_-6px_rgba(4,27,60,0.05),0_20px_25px_-5px_rgba(4,27,60,0.05)]";

const EmptyProjectsIllustration = () => (
    <div
        aria-hidden="true"
        className="relative size-72 shrink-0 overflow-hidden rounded-lg bg-palette-003"
    >
        {/* Decorative bands (top and left) */}
        <div className="absolute inset-x-0 top-0 h-3 bg-palette-002/60" />
        <div className="absolute inset-y-0 left-0 w-3 bg-palette-002/60" />

        {/* Center tile */}
        <div
            className={`absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-palette-002 ${TILE_SHADOW}`}
        >
            <CompassIcon className="h-11 w-auto text-primary-dark" />
        </div>

        {/* Layers chip */}
        <div
            className={`absolute left-[198px] top-[37px] flex size-12 rotate-[6deg] items-center justify-center rounded-lg bg-white ${TILE_SHADOW}`}
        >
            <LayersIcon className="size-[18px] text-primary-dark" />
        </div>

        {/* Ruler chip */}
        <div
            className={`absolute left-[37px] top-[197px] flex size-12 -rotate-[10deg] items-center justify-center rounded-lg bg-white ${TILE_SHADOW}`}
        >
            <RulerIcon className="size-[18px] text-palette-012" />
        </div>
    </div>
);

const ProjectsEmptyState = ({ onCreate }: ProjectsEmptyStateProps) => {
    return (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-10 px-6 py-12 text-center">
            <EmptyProjectsIllustration />

            <div className="flex flex-col items-center gap-3">
                <h2 className="text-h1-2 leading-9 text-primary-dark">
                    No Projects
                </h2>

                <p className="max-w-[434px] text-center text-lg font-semibold leading-7 text-palette-001">
                    You don’t have any projects yet. Start by defining your first
                    architectural workspace to begin tracking tasks and epics.
                </p>
            </div>

            <PrimaryButton
                type="button"
                radius="xs"
                onClick={onCreate}
                className="!w-fit !px-8"
            >
                Create New Project
            </PrimaryButton>
        </div>
    );
};

export default ProjectsEmptyState;
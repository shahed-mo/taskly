import ErrorIcon from "../../../icon/error-cloud.svg?react";

type ProjectsErrorStateProps = {
    onRetry: () => void;
    message?: string;
};

const DEFAULT_MESSAGE =
    "We’re having trouble retrieving your projects right now. Please try again in a moment.";

const ProjectsErrorState = ({
    onRetry,
    message = DEFAULT_MESSAGE,
}: ProjectsErrorStateProps) => {
    return (
        <div
            role="alert"
            className="flex min-h-[420px] flex-col items-center justify-center gap-6 px-6 py-12 text-center"
        >
            <div className="flex size-12 items-center justify-center rounded-lg bg-palette-030">
                <ErrorIcon
                    aria-hidden="true"
                    className="size-6 text-[#BA1A1A]"
                />
            </div>

            <div className="flex flex-col items-center gap-2">
                <h2 className="text-xl font-bold text-primary-dark">
                    Something went wrong
                </h2>

                <p className="max-w-[308px] text-body-lg text-palette-001">
                    {message}
                </p>
            </div>

            <button
                type="button"
                onClick={onRetry}
                className="h-11 rounded-xs bg-primary-dark px-8 text-label-md text-white hover:opacity-90"
            >
                Retry Connection
            </button>
        </div>
    );
};

export default ProjectsErrorState;
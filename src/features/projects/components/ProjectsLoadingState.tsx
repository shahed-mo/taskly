const SkeletonCard = () => (
    <div className="flex min-h-[252px] flex-col gap-4 rounded-lg border border-palette-041/10 bg-background-card p-6">
        <div className="h-32 w-full rounded-md bg-palette-003" />

        <div className="flex flex-col gap-2">
            <div className="h-5 w-3/4 rounded-sm bg-palette-003" />
            <div className="h-3 w-1/2 rounded-sm bg-palette-003" />
        </div>
    </div>
);

const ProjectsLoadingState = () => {
    return (
        <div
            role="status"
            aria-busy="true"
            className="grid animate-pulse grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
            <span className="sr-only">Loading projects</span>

            {[1, 2, 3, 4, 5, 6].map((item) => (
                <SkeletonCard key={item} />
            ))}
        </div>
    );
};

export default ProjectsLoadingState;
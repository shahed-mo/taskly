import { useNavigate } from "react-router";
import PrimaryButton from "../../auth/components/PrimaryButton";
import HeaderAction from "../../../Ui/molecules/HeaderAction";
import { useEffect, useState } from "react";
import { getProjects, type Project as ProjectType } from "../services/projectService";
import { ApiError } from "../../auth/services/apiClient";
import { useAuth } from "../../auth/hooks/useAuth";
import ProjectsList from "../components/ProjectsList";
import ProjectsEmptyState from "../components/ProjectsEmptyState";
import ProjectsErrorState from "../components/ProjectsErrorState";
import ProjectsLoadingState from "../components/ProjectsLoadingState";

const Project = () => {
    const navigate = useNavigate();
    const { signOut } = useAuth();

    const [projects, setProjects] = useState<ProjectType[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    // Bumped by "Retry Connection" to run the fetch again
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let ignore = false;

        const fetchProjects = async () => {
            try {
                const data = await getProjects();

                if (!ignore) {
                    setProjects(data);
                }
            } catch (err) {
                if (ignore) {
                    return;
                }

                // 401: the session is not valid anymore, ProtectedRoute sends the user to /login
                if (err instanceof ApiError && err.status === 401) {
                    void signOut();
                    return;
                }

                setError(
                    err instanceof Error ? err.message : "Something went wrong"
                );
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        };

        fetchProjects();

        return () => {
            ignore = true;
        };
    }, [attempt, signOut]);

    const handleRetry = () => {
        setError("");
        setIsLoading(true);
        setAttempt((current) => current + 1);
    };

    return (
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 p-4 sm:p-6 lg:p-8">
            <HeaderAction
                title="Projects"
                titleClassName="text-h1 text-primary-dark"
                subtitle="Manage and curate your projects"
                subtitleClassName="text-body-lg text-palette-001"
                actions={
                    isLoading ? (
                        // Placeholder for the button while loading (as in the design)
                        <div
                            aria-hidden="true"
                            className="h-10 w-full animate-pulse rounded-sm bg-palette-003 sm:w-[210px]"
                        />
                    ) : (
                        <PrimaryButton
                            type="button"
                            radius="xs"
                            onClick={() => navigate("/project/add")}
                            className="hidden md:block w-full rounded-lg px-5 py-3 sm:w-fit"
                        >
                            Create New Project
                        </PrimaryButton>
                    )
                }
            />

            <section aria-label="Projects" className="w-full">
                {isLoading ? (
                    <ProjectsLoadingState />
                ) : error ? (
                    <ProjectsErrorState onRetry={handleRetry} />
                ) : projects.length === 0 ? (
                    <ProjectsEmptyState onCreate={() => navigate("/project/add")} />
                ) : (
                    <ProjectsList projects={projects} />
                )}
            </section>
        </div>
    );
};

export default Project;
import { Link } from "react-router";

// Mobile only: replaces the "Add Project" card
const AddProjectFab = () => {
    return (
        <Link
            to="/project/add"
            aria-label="Add project"
            className="fixed bottom-20 right-5 z-40 flex size-14 items-center justify-center rounded-xl bg-linear-to-r from-primary-blue to-primary-action text-white shadow-lg shadow-[#041B3C]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-action md:hidden"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-6"
            >
                <path d="M12 5v14M5 12h14" />
            </svg>
        </Link>
    );
};

export default AddProjectFab;
type PaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

// 1 2 3 … 15  |  1 … 6 7 8 … 15  |  1 … 13 14 15
const getPageItems = (current: number, total: number): (number | "…")[] => {
    if (total <= 5) {
        return Array.from({ length: total }, (_, index) => index + 1);
    }

    if (current <= 3) {
        return [1, 2, 3, "…", total];
    }

    if (current >= total - 2) {
        return [1, "…", total - 2, total - 1, total];
    }

    return [1, "…", current - 1, current, current + 1, "…", total];
};

const buttonClass =
    "flex size-8 items-center justify-center rounded-sm border border-palette-041/30 text-xs font-semibold text-palette-001 transition-colors hover:bg-palette-003 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) => {
    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav
            aria-label="Pagination"
            className="hidden items-center justify-end gap-1 md:flex"
        >
            <button
                type="button"
                aria-label="Previous page"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className={buttonClass}
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-4"
                >
                    <path d="M15 6l-6 6 6 6" />
                </svg>
            </button>

            {getPageItems(currentPage, totalPages).map((item, index) =>
                item === "…" ? (
                    <span
                        key={`ellipsis-${index}`}
                        aria-hidden="true"
                        className="flex size-8 items-center justify-center text-xs text-palette-001"
                    >
                        …
                    </span>
                ) : (
                    <button
                        key={item}
                        type="button"
                        aria-label={`Go to page ${item}`}
                        aria-current={item === currentPage ? "page" : undefined}
                        onClick={() => onPageChange(item)}
                        className={`${buttonClass} ${
                            item === currentPage
                                ? "!border-primary-dark !bg-primary-dark text-white"
                                : ""
                        }`}
                    >
                        {item}
                    </button>
                )
            )}

            <button
                type="button"
                aria-label="Next page"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className={buttonClass}
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-4"
                >
                    <path d="M9 6l6 6-6 6" />
                </svg>
            </button>
        </nav>
    );
};

export default Pagination;
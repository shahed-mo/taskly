
import { useEffect } from "react";

type ToastProps = {
    message: string;
    onClose: () => void;
    type?: "success" | "error";
};

const Toast = ({ message, onClose, type="error" }: ToastProps) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 4000);

        return () => clearTimeout(timer);
    }, [onClose]);

    const isSuccess = type === "success";

    return (
        <div
            role="alert"
            className={`fixed right-5 top-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm items-start gap-3 rounded-xl border bg-white p-4 shadow-xl animate-in slide-in-from-top-3 fade-in duration-300 ${
                isSuccess
                    ? "border-green-100 shadow-green-900/5"
                    : "border-red-100 shadow-red-900/5"
            }`}
        >
            {/* Status Icon */}
            <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                    isSuccess ? "bg-green-50" : "bg-red-50"
                }`}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`size-5 ${
                        isSuccess ? "text-green-600" : "text-red-500"
                    }`}
                    aria-hidden="true"
                >
                    {isSuccess ? (
                        <path d="m5 12 4 4L19 6" />
                    ) : (
                        <>
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 8v4m0 4h.01" />
                        </>
                    )}
                </svg>
            </div>

            {/* Message */}
            <div className="min-w-0 flex-1 pt-0.5">
                <h3 className="text-sm font-semibold text-gray-900">
                    {isSuccess ? "Success" : "Something went wrong"}
                </h3>

                <p className="mt-1 break-words text-sm leading-5 text-gray-500">
                    {message}
                </p>
            </div>

            {/* Close Button */}
            <button
                type="button"
                onClick={onClose}
                aria-label="Close notification"
                className="flex size-7 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            >
                <span className="text-xl leading-none">×</span>
            </button>
        </div>
    );
};

export default Toast;

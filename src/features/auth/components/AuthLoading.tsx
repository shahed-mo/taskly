type AuthLoadingProps = {
    message?: string;
};

const AuthLoading = ({ message = "Checking your session..." }: AuthLoadingProps) => {
    return (
        <div
            role="status"
            className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50"
        >
            <div
                aria-hidden="true"
                className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"
            />
            <p className="text-sm font-medium text-blue-600">{message}</p>
        </div>
    );
};

export default AuthLoading;

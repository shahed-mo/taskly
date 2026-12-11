import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: ReactNode;
  hint?: string;
  error?: string;
  rightElement?: ReactNode; // مثلًا أيقونة العين
};

const TextInput = forwardRef<HTMLInputElement, Props>(
  (
    {
      label,
      hint,
      error,
      rightElement,
      className = "",
      id: idProp,
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    // One id for both the label and the input: the one passed in, or a generated one
    const id = idProp ?? generatedId;
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;

    const describedBy =
      [error ? errorId : null, hint ? hintId : null, ariaDescribedBy]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={id} className="md:text-micro text-caption text-palette-012 ">
          {label}
        </label>
        <div className="relative">
          <input
            id={id}
            ref={ref}
            {...props}
            aria-invalid={ariaInvalid ?? Boolean(error)}
            aria-describedby={describedBy}
            className={`h-12 w-full rounded-sm bg-palette-002 px-4 text-body-md-2 text-text-primary placeholder:text-text-muted
               outline-none focus:ring-2 focus:ring-primary-action ${rightElement ? "pr-10" : ""} ${className}`}
          />
          {rightElement && (
            <div className="absolute inset-y-0 right-3 flex items-center">
              {rightElement}
            </div>
          )}
        </div>
        {error && (
          <span id={errorId} className="text-caption text-red-500">
            {error}
          </span>
        )}
        {hint && (
          <span id={hintId} className="text-caption text-palette-041 font-normal">
            {hint}
          </span>
        )}
      </div>
    );
  }
);

export default TextInput;
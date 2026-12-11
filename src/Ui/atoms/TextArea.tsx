import { forwardRef, useId, useState, type TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  optional?: boolean;
  maxLength?: number;
  error?: string;
};

const TextArea = forwardRef<HTMLTextAreaElement, Props>(
  ({ label,error, optional, maxLength = 500, className = "", id: idProp, onChange, ...props }, ref) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const [length, setLength] = useState(String(props.defaultValue ?? props.value ?? "").length);

    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label htmlFor={id} className="md:text-micro text-caption text-palette-012">
            {label}
          </label>
          {optional && (
            <span className="text-caption-2 text-[#4F5F7B99]">Optional</span>
          )}
        </div>
        <textarea
          id={id}
          ref={ref}
          
          {...props}
          onChange={(e) => {
            setLength(e.target.value.length);
            onChange?.(e);
          }}
          className={`min-h-[140px] w-full resize-none rounded-sm bg-palette-002 p-4 text-body-md-2 text-text-primary placeholder:text-text-muted outline-none focus:ring-2 focus:ring-primary-action ${className}`}
        />
        {error && (
          <span className="text-sm text-red-500">
            {error}
          </span>
        )}
        <span className="text-right text-caption font-bold text-palette-041">
          {length} / {maxLength} characters
        </span>
      </div>
    );
  }
);

export default TextArea;
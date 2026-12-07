import type { ButtonHTMLAttributes } from "react";

export default function PrimaryButton({
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`h-11 w-full rounded-md bg-linear-to-r 
        from-primary-blue to-primary-action text-label-md text-white
        disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
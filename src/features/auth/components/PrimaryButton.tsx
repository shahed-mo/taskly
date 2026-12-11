import type { ButtonHTMLAttributes } from "react";

const radiusClass = {
  xs: "rounded-xs",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
} as const;

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  // Full width by default (auth forms). Pass false to hug the content.
  fullWidth?: boolean;
  radius?: keyof typeof radiusClass;
};

export default function PrimaryButton({
  className = "",
  fullWidth = true,
  radius = "md",
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      className={`h-11 items-center justify-center gap-2 px-8
        bg-linear-to-r from-primary-blue to-primary-action
        text-label-md text-white disabled:opacity-50
        ${radiusClass[radius]}
        ${fullWidth ? "flex w-full" : "inline-flex"} ${className}`}
      {...props}
    />
  );
}
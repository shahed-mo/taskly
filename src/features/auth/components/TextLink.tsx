import { Link, type LinkProps } from "react-router";

export default function TextLink({
  className = "text-label-md text-primary-dark",
  ...props
}: LinkProps) {
  return <Link className={className} {...props} />;
}
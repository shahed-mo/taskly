import { getInitials } from "../utils/getInitials";

type AvatarProps = {
  name?: string;
};

const FALLBACK_INITIAL = "?";

const Avatar = ({ name }: AvatarProps) => {
  const initials = getInitials(name) || FALLBACK_INITIAL;

  return (
    <div
      role="img"
      aria-label={name?.trim() || "User avatar"}
      className="flex size-10 items-center justify-center rounded-lg bg-primary-dark text-label-lg text-background-card"
    >
      <span aria-hidden="true">{initials}</span>
    </div>
  );
};

export default Avatar;
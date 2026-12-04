import { getInitials } from "../utils/getInitials";

type AvatarProps = {
  name?: string;
};

const Avatar = ({ name }: AvatarProps) => {
  return (
    <div className="flex size-10 items-center justify-center rounded-lg bg-primary-dark text-label-lg text-background-card">
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
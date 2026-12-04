import Avatar from "../atoms/Avatar";

type UserInfoProps = {
  name?: string;
  jobTitle?: string;
};

const UserInfo = ({ name, jobTitle }: UserInfoProps) => {
  const displayName = name?.trim() || "User";
  const displayJobTitle = jobTitle?.trim() || "No job title";

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="min-w-0 text-right">
        <p className="truncate text-label-md text-primary-dark">
          {displayName}
        </p>

        <p className="truncate text-micro text-primary-dark">
          {displayJobTitle}
        </p>
      </div>

      <Avatar name={displayName} />
    </div>
  );
};

export default UserInfo;
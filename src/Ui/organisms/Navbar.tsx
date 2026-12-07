import UserInfo from "../molecules/UserInfo";
import MenuIcon from "../../icon/menu.svg?react";

type NavbarProps = {
  name?: string;
  jobTitle?: string;
  onMenuClick: () => void;
};

const Navbar = ({ name, jobTitle, onMenuClick }: NavbarProps) => {
  return (
<header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-black/10 bg-background-card px-4 py-3 lg:px-6">      {/* Menu + Title: موبايل بس */}
      <div className="flex items-center gap-4 lg:hidden">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="flex size-8 items-center justify-center text-primary-dark"
        >
          <MenuIcon className="h-3 w-[18px]" />
        </button>

        <span className="text-lg font-bold tracking-wide text-primary-dark">
          TASKLY
        </span>
      </div>

      <div className="ml-auto">
        <UserInfo name={name} jobTitle={jobTitle} />
      </div>
    </header>
  );
};

export default Navbar;
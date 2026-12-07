import LogoIcon from "../../../icon/Container.svg?react";

const Logo = () => {
  return (
    <header className="absolute top-6 left-6 flex items-center gap-2">
      <LogoIcon className="size-5 text-primary" />
      <span className="text-h3 text-primary">TASKLY</span>
    </header>
  );
};

export default Logo;
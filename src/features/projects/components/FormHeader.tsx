import Overlay from "../../../icon/overlay.svg?react";

const Header = () => {
  return (
    <div className="flex w-full flex-col pb-6 md:border-b md:border-palette-003 md:px-8 md:pb-10 md:pt-8">
      <div className="flex w-full flex-row items-center gap-4">
        {/* الأيقونة مخفية على الموبايل زي التصميم */}
        <div className="hidden w-fit flex-col rounded bg-primary-action/10 p-3 md:flex">
          <Overlay className="h-5 w-[22px]" />
        </div>
        <div className="flex min-w-0 flex-col">
          <h2 className="font-inter text-h3 font-semibold leading-8 tracking-[-0.3px] text-primary-dark md:text-h2">
            Initialize New Project
          </h2>
          <p className="text-body-md-2 text-palette-012">
            Define the scope and foundational details of your project.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
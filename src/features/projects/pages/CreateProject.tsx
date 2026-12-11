import FormHeader from "../components/FormHeader";
import ProjectForm from "../components/ProjectForm";
import Lam from "../../../icon/lam.svg?react";
import HeaderAction from "../../../Ui/molecules/HeaderAction";

const CreateProject = () => {
  return (
    <div className="flex min-h-full w-full flex-col gap-6 p-4 sm:p-6 lg:gap-10 lg:p-8">
      {/* الديسكتوب والتابلت بس */}
      <div className="hidden md:block">
        <HeaderAction
          title="Add New Project"
          breadcrumbs={[
            { label: "PROJECTS", to: "/project" },
            { label: "ADD NEW PROJECT" },
          ]}
        />
        
      </div>

      <div className="mx-auto flex w-full max-w-[960px] flex-col">
        <div
          className="mx-auto flex w-full max-w-2xl flex-col md:rounded-lg md:border
          md:border-palette-041/20 md:bg-background-card md:shadow-[0_0_2px_rgba(0,0,0,0.1)]"
        >
          <FormHeader />
          <ProjectForm />

          {/* Pro Tip */}
          <div className="mt-6 flex w-full flex-row items-start gap-3 
          rounded-lg bg-palette-003 p-4 md:mt-0 md:items-center md:rounded-none md:rounded-b-lg md:p-6">
            <Lam className="hidden mt-0.5 h-[15px] w-[11.25px] shrink-0 text-palette-012 md:mt-0 md:block" />
            <p className="flex flex-col md:flex-row gap-2 text-body-sm-2 text-palette-012">
              <span className="md:text-body-sm text-label-md-2">Pro Tip: </span>
              You can invite project members and assign epics immediately after
              the initial creation process.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;
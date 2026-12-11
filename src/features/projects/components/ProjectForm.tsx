
import TextInput from "../../../Ui/atoms/TextInput";
import TextArea from "../../../Ui/atoms/TextArea";
import PrimaryButton from "../../auth/components/PrimaryButton";
import Toast from "../../../Ui/atoms/Toast";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { type ProjectFormValues, AddProjectSchema } from "../schema/ProjectSchema";
import { createProject } from "../services/projectService";

const ProjectForm = () => {
  const navigate = useNavigate();

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(AddProjectSchema),
  });

  const onSubmit = async (data: ProjectFormValues) => {
    setToast(null);

    try {
      await createProject(data);

      reset();

      setToast({
        message: "Project created successfully",
        type: "success",
      });
    } catch (error) {
      setToast({
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        type: "error",
      });
    }
  };

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

     <form
  onSubmit={handleSubmit(onSubmit)}
  className="flex w-full flex-col gap-6 md:gap-8 md:p-8"
>
  <TextInput
    label={
      <>
        PROJECT TITLE <span className="text-red-500">*</span>
      </>
    }
    placeholder="Taskly"
    {...register("name")}
    error={errors.name?.message}
  />

  <TextArea
    label="Description"
    optional
    {...register("description")}
    error={errors.description?.message}
    placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
  />

  {/* Actions: على الموبايل Create فوق وBack تحته، على md+ جنب بعض */}
  <div className="flex w-full flex-col-reverse items-center gap-2 pt-2 md:flex-row md:justify-between md:pt-4">
    <button
      type="button"
      className="w-full px-6 py-3 text-sm md:w-auto"
      onClick={() => navigate("/project")}
    >
      <span className="text-center text-sm font-semibold leading-5 text-palette-012 max-md:text-primary-dark">
        Back
      </span>
    </button>

    <div className="w-full md:w-auto">
      <PrimaryButton
        type="submit"
        fullWidth
        className="md:w-auto"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Creating..." : "Create Project"}
      </PrimaryButton>
    </div>
  </div>
</form>
    </>
  );
};

export default ProjectForm;

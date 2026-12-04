
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";

import TextInput from "../../../Ui/atoms/TextInput";
import PasswordHints from "./PasswordHints";
import PrimaryButton from "./PrimaryButton";
import TextLink from "./TextLink";

import {
  signUpSchema,
  type SignUpFormValues,
} from "../schemas/signUpSchema";

import { signUp } from "../sevices/authService";
import EyeIcon from "../../../icon/Eye.svg?react";

const SignUpForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpFormValues) => {
    setServerError(null);

    try {
      await signUp(data);
      navigate("/login");
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Create account"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-4"
    >
      {/* Server Error */}
      {serverError && (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600 md:col-span-2"
        >
          {serverError}
        </div>
      )}

      {/* Name */}
      <div className="md:col-span-2">
        <TextInput
          id="signup-name"
          label="Name"
          placeholder="Enter your full name"
          hint="3-50 characters, letters only."
          {...register("name")}
          error={errors.name?.message}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "signup-name-error" : undefined}
        />
      </div>

      {/* Email */}
      <div className="md:col-span-2">
        <TextInput
          id="signup-email"
          label="Email"
          type="email"
          placeholder="yourname@company.com"
          {...register("email")}
          error={errors.email?.message}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "signup-email-error" : undefined}
        />
      </div>

      {/* Job Title */}
      <div className="md:col-span-2">
        <TextInput
          id="signup-job-title"
          label={
            <>
              Job Title <span>(Optional)</span>
            </>
          }
          placeholder="e.g. Project Manager"
          {...register("jobTitle")}
          error={errors.jobTitle?.message}
          aria-invalid={Boolean(errors.jobTitle)}
          aria-describedby={
            errors.jobTitle ? "signup-job-title-error" : undefined
          }
        />
      </div>

      {/* Password */}
      <div className="order-1">
        <TextInput
          id="signup-password"
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          {...register("password")}
          error={errors.password?.message}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={
            errors.password
              ? "signup-password-error"
              : "password-hints"
          }
          rightElement={
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((prev) => !prev)}
              className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <EyeIcon
                className="size-5 text-text-muted"
                aria-hidden="true"
                focusable="false"
              />
            </button>
          }
        />
      </div>

      {/* Confirm Password */}
      <div className="order-3 md:order-2">
        <TextInput
          id="signup-confirm-password"
          label="Confirm Password"
          type="password"
          placeholder="Repeat your password"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={
            errors.confirmPassword
              ? "signup-confirm-password-error"
              : undefined
          }
        />
      </div>

      {/* Password Hints */}
      <div
        id="password-hints"
        className="order-2 md:order-3 md:col-span-2"
      >
        <PasswordHints />
      </div>

      {/* Submit Button */}
      <div className="order-4 md:col-span-2">
        <PrimaryButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating Account..." : "Create Account"}
        </PrimaryButton>
      </div>

      {/* Login Link */}
      <p className="order-5 text-center text-body-md-2 text-palette-012 md:col-span-2">
        Already have an account? <TextLink to="/login">Log in</TextLink>
      </p>
    </form>
  );
};

export default SignUpForm;

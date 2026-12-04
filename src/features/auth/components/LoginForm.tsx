import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";

import TextInput from "../../../Ui/atoms/TextInput";
import TextLink from "./TextLink";
import PrimaryButton from "./PrimaryButton";

import {
  LoginSchema,
  type LoginFormValues,
  type LoginFormData,
} from "../schemas/loginSchema";

import { login } from "../sevices/login";
import { saveSession } from "../utils/authStorage";
import EyeIcon from "../../../icon/Eye.svg?react";

const LoginForm = () => {
  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues, unknown, LoginFormData>({
    resolver: zodResolver(LoginSchema),
  });

  const emailField = register("email");
  const passwordField = register("password");

  const onSubmit = async (data: LoginFormData) => {
    setErrorMessage("");

    try {
      const result = await login(data);
      saveSession(result, data.rememberMe);
      navigate("/project",{replace:true});
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {/* Email */}
      <TextInput
        id="login-email"
        label="Email"
        type="email"
        placeholder="yourname@company.com"
        {...emailField}
        error={errors.email?.message}
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? "email-error" : undefined}
      />

      {/* Password */}
      <TextInput
        id="login-password"
        label="Password"
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        {...passwordField}
        error={errors.password?.message}
        aria-invalid={Boolean(errors.password)}
        aria-describedby={errors.password ? "password-error" : undefined}
        rightElement={
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            <EyeIcon
              className="size-5 text-text-muted"
              aria-hidden="true"
            />
          </button>
        }
      />

      {/* Server Error */}
      {errorMessage && (
        <p
          className="text-sm text-red-500"
          role="alert"
          aria-live="assertive"
        >
          {errorMessage}
        </p>
      )}

      {/* Remember Me & Forgot Password */}
      <div className="flex items-center justify-between">
        <label
          htmlFor="remember-me"
          className="flex items-center gap-2 text-body-md text-palette-001"
        >
          <input
            id="remember-me"
            type="checkbox"
            className="size-4 shrink-0 cursor-pointer rounded-[2px] border border-palette-041 bg-palette-003"
            {...register("rememberMe")}
          />
          Remember Me
        </label>

        <TextLink
          to=""
          className="text-primary-dark text-body-md"
        >
          Forgot Password?
        </TextLink>
      </div>

      {/* Submit */}
      <PrimaryButton type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Logging In..." : "Log In"}
      </PrimaryButton>

      {/* Sign Up Link */}
      <div className="flex w-full flex-col items-center border-t border-palette-041/15 pt-8">
        <p className="text-center text-body-md-2 text-palette-012">
          Don't have an account? <TextLink to="/sign-up">Sign Up</TextLink>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
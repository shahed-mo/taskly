import { passwordRules } from "../schemas/passwordSchema";

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="size-3.5 shrink-0 text-success-dark" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
    <path d="M5.2 8.2l2 2 3.6-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EmptyIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="size-3.5 shrink-0 text-palette-001" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

type PasswordHintsProps = {
  password?: string;
};

const PasswordHints = ({ password = "" }: PasswordHintsProps) => (
  <ul className="grid w-full grid-cols-1 gap-[7.5px] rounded-lg bg-palette-017 p-4 sm:grid-cols-2">
    {passwordRules.map((rule) => {
      // Rules like "no spaces" pass trivially on an empty value, so show them as unmet until the user types
      const isMet = password.length > 0 && rule.test(password);

      return (
        <li
          key={rule.id}
          className="flex items-center gap-2 text-caption-2 text-text-secondary"
        >
          {isMet ? <CheckIcon /> : <EmptyIcon />}
          <span className="sr-only">{isMet ? "Met: " : "Not met: "}</span>
          {rule.label}
        </li>
      );
    })}
  </ul>
);

export default PasswordHints;
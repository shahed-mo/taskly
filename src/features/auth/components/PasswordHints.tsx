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

const PasswordHints = () => (
  <ul className="flex w-full flex-col gap-[7.5px] rounded-lg bg-palette-017 p-4">
    <li className="flex items-center gap-2 text-caption-2 text-text-secondary">
      <CheckIcon />
      At least 8 characters
    </li>
    <li className="flex items-center gap-2 text-caption-2 text-text-secondary">
      <EmptyIcon />
      One uppercase, lowercase, and digit
    </li>
    <li className="flex items-center gap-2 text-caption-2 text-text-secondary">
      <EmptyIcon />
      One special character
    </li>
  </ul>
);

export default PasswordHints;
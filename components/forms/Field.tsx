import { useId } from "react";

type Props = {
  label: string;
  error?: string;
  hint?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
  className?: string;
  optional?: boolean;
};

/** Accessible label + control + error wiring for the editorial underline fields. */
export function Field({ label, error, hint, children, className = "", optional }: Props) {
  const id = useId();
  const describedBy = [error ? `${id}-err` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow flex items-baseline justify-between gap-4 opacity-80">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal opacity-60">Optional</span>}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": describedBy })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs opacity-60">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-2 text-xs text-clay" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

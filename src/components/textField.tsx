import type { ReactNode } from "react";

export type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void; // gets the typed text, not the event
  onBlur?: () => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  error?: string; // when set, the field turns red and shows this message
  labelExtra?: ReactNode; // shown on the right of the label, like the "+100 XP" tag
  inputClassName?: string;
  children?: ReactNode; // placed inside the input box, like a Show/Hide button
};

export default function TextField({
  id,
  label,
  value,
  onChange,
  onBlur,
  type = "text",
  placeholder,
  autoComplete,
  error,
  labelExtra,
  inputClassName,
  children,
}: TextFieldProps) {
  return (
    <div className="field">
      <div className="field-label">
        <label htmlFor={id}>{label}</label>
        {labelExtra}
      </div>
      <div className="field-control">
        <input
          id={id}
          name={id}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          className={inputClassName}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
        />
        {children}
      </div>
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

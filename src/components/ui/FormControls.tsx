import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

interface FieldWrapperProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  hint,
  error,
  children,
}: FieldWrapperProps) {
  return (
    <div className="ae-field">
      <label htmlFor={id} className="ae-label">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="ae-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="ae-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  hasError?: boolean;
}

export function Input({
  id,
  hasError = false,
  className = "",
  ...props
}: InputProps) {
  return (
    <input
      id={id}
      aria-invalid={hasError || undefined}
      className={`ae-input ${className}`.trim()}
      {...props}
    />
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  hasError?: boolean;
  children: ReactNode;
}

export function Select({
  id,
  hasError = false,
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <select
      id={id}
      aria-invalid={hasError || undefined}
      className={`ae-select ${className}`.trim()}
      {...props}
    >
      {children}
    </select>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  hasError?: boolean;
}

export function Textarea({
  id,
  hasError = false,
  className = "",
  ...props
}: TextareaProps) {
  return (
    <textarea
      id={id}
      aria-invalid={hasError || undefined}
      className={`ae-textarea ${className}`.trim()}
      {...props}
    />
  );
}

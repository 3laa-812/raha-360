import { useId, type ReactNode } from 'react';

interface ControlProps {
  id: string;
  invalid: boolean;
  'aria-describedby'?: string;
}

/** Label, control and error message wired together for screen readers. */
export function FormField({
  label,
  error,
  action,
  children,
}: {
  label: string;
  error?: string;
  action?: ReactNode; // e.g. "Forgot password?" link on the label row
  children: (props: ControlProps) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        {action}
      </div>
      {children({ id, invalid: !!error, 'aria-describedby': error ? errorId : undefined })}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

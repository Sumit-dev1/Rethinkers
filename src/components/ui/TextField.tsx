import { AlertCircle } from 'lucide-react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

// Figma Component/TextField: 48px input / 140px textarea, radius/md, 2px Cobalt focus border.
const FIELD =
  'w-full rounded-md border bg-canvas px-4 py-3 text-body text-heading placeholder:text-muted transition-colors focus:outline-none focus:ring-1 focus:ring-inset';
const OK = 'border-line focus:border-brand focus:ring-brand';
const ERR = 'border-danger focus:border-danger focus:ring-danger';

interface BaseProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}

function Label({ id, label }: { id: string; label: string }) {
  return (
    <label htmlFor={id} className="block text-label-sm text-heading">
      {label}
    </label>
  );
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-body-sm font-medium text-danger">
      <AlertCircle className="mt-[3px] h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

type InputProps = BaseProps & { multiline?: false } & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>;
type AreaProps = BaseProps & { multiline: true } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'>;

/** Figma Component/TextField — Type=Input or Type=TextArea (multiline). */
export function TextField(props: InputProps | AreaProps) {
  const { id, label, error, hint, className = '' } = props;
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;
  const a11y = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy };
  const tone = error ? ERR : OK;

  let control;
  if (props.multiline) {
    const { multiline: _m, label: _l, error: _e, hint: _h, className: _c, id: _i, ...rest } = props;
    control = <textarea {...rest} {...a11y} className={`${FIELD} ${tone} min-h-[140px] resize-y`} />;
  } else {
    const { multiline: _m, label: _l, error: _e, hint: _h, className: _c, id: _i, ...rest } = props;
    control = <input {...rest} {...a11y} className={`${FIELD} ${tone} h-12`} />;
  }

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <Label id={id} label={label} />
      {control}
      {hint && !error && (
        <p id={hintId} className="text-body-sm text-muted">
          {hint}
        </p>
      )}
      <ErrorText id={errId} message={error} />
    </div>
  );
}

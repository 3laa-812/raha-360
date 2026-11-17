'use client';

import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import { cn } from '@/utils/cn';

interface Props {
  length: number;
  value: string;
  onChange: (value: string) => void;
  label: string; // accessible name, e.g. "Verification code"
  invalid?: boolean;
}

/** 56px digit boxes (Figma 405:1624) with auto-advance, backspace and paste. Always left-to-right. */
export function OtpInput({ length, value, onChange, label, invalid }: Props) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const focus = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();

  const handleChange = (i: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1);
    if (!digit) return;
    const at = Math.min(i, value.length); // keep the code gap-free
    onChange((value.slice(0, at) + digit + value.slice(at + 1)).slice(0, length));
    focus(at + 1);
  };

  const handleKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const at = value[i] ? i : i - 1;
      if (at >= 0) onChange(value.slice(0, at) + value.slice(at + 1));
      focus(at);
    } else if (e.key === 'ArrowLeft') focus(i - 1);
    else if (e.key === 'ArrowRight') focus(i + 1);
  };

  const handlePaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!digits) return;
    onChange(digits);
    focus(digits.length);
  };

  return (
    <div
      role="group"
      aria-label={label}
      dir="ltr"
      className="flex justify-center gap-2"
      onPaste={handlePaste}
    >
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={value[i] ?? ''}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={2}
          aria-label={`${label} ${i + 1}`}
          aria-invalid={invalid || undefined}
          className={cn(
            'size-14 rounded-lg border bg-white text-center text-2xl font-semibold text-auth-heading-doctor outline-none focus-visible:ring-1 dark:bg-surface',
            invalid
              ? 'border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600/30'
              : 'border-auth-border-doctor focus-visible:border-auth-primary focus-visible:ring-auth-primary/40',
          )}
        />
      ))}
    </div>
  );
}

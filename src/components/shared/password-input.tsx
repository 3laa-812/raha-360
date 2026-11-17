'use client';

import { useTranslations } from 'next-intl';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { EyeIcon, EyeOffIcon } from '@/components/icons';
import { TextField, type TextFieldProps } from '@/components/ui/text-field';

export interface PasswordInputProps extends Omit<ComponentProps<'input'>, 'type'> {
  variant?: TextFieldProps['variant'];
  invalid?: boolean;
  leading?: ReactNode;
}

export function PasswordInput({
  variant = 'doctorFilled',
  invalid,
  leading,
  className,
  ...props
}: PasswordInputProps) {
  const t = useTranslations('auth');
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      type={visible ? 'text' : 'password'}
      variant={variant}
      invalid={invalid}
      leading={leading}
      className={className}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t('hidePassword') : t('showPassword')}
          aria-pressed={visible}
          className="flex size-10 items-center justify-center text-auth-placeholder transition-colors hover:text-auth-heading-doctor"
        >
          {visible ? <EyeOffIcon className="size-[18px]" /> : <EyeIcon className="size-[18px]" />}
        </button>
      }
      {...props}
    />
  );
}

'use client';

import { Check, Circle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/utils/cn';
import { passwordChecks } from '../schemas';

export function PasswordRules({ value }: { value: string }) {
  const t = useTranslations('auth.reset');
  const checks = passwordChecks(value);
  const rules = [
    ['length', t('ruleLength')],
    ['upper', t('ruleUpper')],
    ['number', t('ruleNumber')],
    ['special', t('ruleSpecial')],
  ] as const;

  return (
    <div className="rounded-md border border-border bg-muted/60 p-3">
      <p className="mb-2 text-sm font-medium">{t('rulesTitle')}</p>
      <ul className="space-y-1.5">
        {rules.map(([key, label]) => {
          const ok = checks[key];
          return (
            <li
              key={key}
              className={cn(
                'flex items-center gap-2 text-sm',
                ok ? 'text-success' : 'text-foreground-secondary',
              )}
            >
              {ok ? (
                <Check aria-hidden className="size-4" />
              ) : (
                <Circle aria-hidden className="size-4 text-foreground-muted" />
              )}
              <span>{label}</span>
              <span className="sr-only">{ok ? '✓' : ''}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

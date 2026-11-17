'use client';

import { useTranslations } from 'next-intl';
import { RequirementIcon } from '@/components/icons';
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
    <div className="space-y-2 rounded-lg border border-auth-border-admin/50 bg-auth-bg-admin p-[17px]">
      <p className="text-[13px] font-bold leading-[18px] text-auth-heading-admin">
        {t('rulesTitle')}
      </p>
      <ul className="space-y-1">
        {rules.map(([key, label]) => {
          const ok = checks[key];
          return (
            <li
              key={key}
              className={cn(
                'flex items-center gap-2 text-[13px] leading-[18px] transition-colors',
                ok ? 'text-success' : 'text-auth-label',
              )}
            >
              <RequirementIcon
                met={ok}
                className={cn('size-[13.33px] shrink-0', ok ? 'text-success' : 'text-auth-label')}
              />
              <span>{label}</span>
              <span className="sr-only">{ok ? '✓' : ''}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

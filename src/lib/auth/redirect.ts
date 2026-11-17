import type { AppKind } from '@/types/auth';

// Only allow same-app relative paths for ?next= (blocks open redirects).
export function safeNext(value: string | undefined, app: AppKind): string {
  const fallback = `/${app}`;
  if (!value || !value.startsWith(`/${app}`) || value.startsWith('//') || /[\\:]/.test(value)) {
    return fallback;
  }
  return value;
}

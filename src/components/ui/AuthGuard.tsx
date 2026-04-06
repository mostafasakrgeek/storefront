'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Lock, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/features/auth/store/authStore';
import { getLoginUrlWithReturn } from '@/features/auth/utils/loginRedirect';
import { Button } from '@/shared/ui/button';

type AuthGuardProps = {
  children: ReactNode;
  /** Headline when sign-in is required. */
  title?: string;
  /** Supporting text under the headline. */
  message?: string;
  /** Label for the primary button. */
  signInLabel?: string;
};

/**
 * Renders `children` only when the user has an access token after auth storage has rehydrated.
 * Otherwise shows a sign-in prompt with a button to `/login?from=<current path + query>`.
 */
export function AuthGuard({
  children,
  title = 'Sign in to continue',
  message = 'This area is only available when you are signed in. Use your account to view this page and pick up where you left off.',
  signInLabel = 'Sign in',
}: AuthGuardProps) {
  const router = useRouter();
  const accessToken = useAuthStore((s) => s.accessToken);
  const isAuthed = !!accessToken;

  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void Promise.resolve(useAuthStore.persist.rehydrate()).finally(() => setHydrated(true));
  }, []);

  const goToLogin = () => {
    router.replace(getLoginUrlWithReturn());
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-[min(320px,50vh)] items-center justify-center px-4 py-16">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-200/80 bg-zinc-50/80 px-10 py-12 dark:border-zinc-800 dark:bg-zinc-900/40">
          <Loader2 className="h-8 w-8 animate-spin text-zinc-400" aria-hidden />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Checking your session…</p>
        </div>
      </div>
    );
  }

  if (isAuthed) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex min-h-[min(480px,65vh)] w-full items-center justify-center overflow-hidden px-4 py-12 sm:py-16">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,var(--tw-gradient-stops))] from-zinc-200/70 via-transparent to-transparent dark:from-zinc-800/40"
        aria-hidden
      />
      <div className="relative z-10 w-full max-w-[440px]">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.12)] dark:border-zinc-800 dark:bg-zinc-950 sm:p-10">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white dark:bg-zinc-100 dark:text-zinc-900">
            <Lock className="h-7 w-7" strokeWidth={1.75} aria-hidden />
          </div>

          <h1 className="text-center text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-2xl">
            {title}
          </h1>
          <p className="mt-3 text-center text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {message}
          </p>

          <div className="mt-8 flex justify-center">
            <Button
              type="button"
              onClick={goToLogin}
              variant="default"
              size="lg"
              className="h-12 min-w-[200px] rounded-xl px-8 text-sm font-semibold shadow-lg shadow-zinc-900/10"
            >
              {signInLabel}
              <ArrowRight className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

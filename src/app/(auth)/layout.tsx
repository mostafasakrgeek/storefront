import React from 'react';
import { Toaster } from '@/components/ui/sonner';
import Image from 'next/image';
import Link from 'next/link';
import Logo from '@/assets/PayskyLogo.png';

export const dynamic = 'force-dynamic';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="min-h-dvh bg-linear-to-b from-white to-(--color-surface)">
        <div className="mx-auto min-h-dvh w-full max-w-6xl px-4 py-6 sm:py-10">
          {/* Branded auth header */}
          <header className="flex items-center justify-between py-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src={Logo} alt="Logo" className="w-[110px] bg-black p-2 rounded-md" priority />
              <span className="hidden sm:inline text-sm text-(--color-text-muted)">Storefront</span>
            </Link>

            <Link href="/" className="text-sm font-medium text-(--color-primary) hover:underline">
              Back to store
            </Link>
          </header>

          {/* Content */}
          <section className="mt-8 grid items-center gap-8 lg:grid-cols-2">
            {/* Left: marketing panel */}
            <div className="hidden lg:block">
              <div className="rounded-2xl border bg-white/70 p-8 shadow-sm backdrop-blur">
                <h2 className="text-3xl font-semibold tracking-tight text-(--color-primary)">
                  Welcome back
                </h2>
                <p className="mt-2 text-sm leading-6 text-(--color-text-muted)">
                  Sign in to continue your shopping experience, track orders, and checkout faster.
                </p>

                <div className="mt-6 grid gap-3 text-sm text-(--color-text-muted)">
                  <div className="rounded-xl border bg-white p-4">
                    Faster checkout with saved details.
                  </div>
                  <div className="rounded-xl border bg-white p-4">
                    View your cart and order status anytime.
                  </div>
                </div>
              </div>
            </div>

            {/* Right: form slot */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md">
                {children}
                <p className="mt-6 text-center text-xs text-(--color-text-muted)">
                  By continuing, you agree to our terms and privacy policy.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Toaster position="top-right" richColors closeButton={false} />
    </>
  );
}

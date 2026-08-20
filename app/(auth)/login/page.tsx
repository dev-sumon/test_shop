// app/(auth)/login/page.tsx
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import BrandPanel from '@/components/auth/BrandPanel';
import { FormField, PasswordField } from '@/components/auth/FormField';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    const form = new FormData(e.currentTarget);
    const email = String(form.get('email') ?? '');
    const password = String(form.get('password') ?? '');

    const nextErrors: typeof errors = {};
    if (!email) nextErrors.email = 'Enter your email address.';
    if (!password) nextErrors.password = 'Enter your password.';
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      // TODO: replace with your Laravel auth endpoint
      // await api.post("/login", { email, password });
      await new Promise((r) => setTimeout(r, 900));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen">
      <BrandPanel
        variant="returning"
        eyebrow="WELCOME BACK"
        headline="Continue your line."
        subtext="Right where you left it — your dashboard, orders, and settings are all still here."
      />

      <div className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-[380px]">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#12302B]/25">
                <div className="h-2 w-2 rounded-full bg-[#E8A33D]" />
              </div>
              <span className="font-mono text-[13px] tracking-[0.18em] text-[#12211E]/60">
                YOURAPP
              </span>
            </div>
          </div>

          <h2 className="font-serif text-[28px] leading-tight text-[#12211E]">
            Log in
          </h2>
          <p className="mt-1.5 text-[14px] text-[#12211E]/55">
            New here?{' '}
            <Link
              href="/register"
              className="font-medium text-[#12302B] underline underline-offset-2"
            >
              Create an account
            </Link>
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 flex flex-col gap-5"
          >
            <FormField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              error={errors.email}
            />
            <div>
              <PasswordField
                label="Password"
                name="password"
                autoComplete="current-password"
                placeholder="••••••••"
                error={errors.password}
              />
              <div className="mt-2 flex items-center justify-between">
                <label className="flex items-center gap-2 text-[13px] text-[#12211E]/65">
                  <input
                    type="checkbox"
                    name="remember"
                    className="h-4 w-4 rounded border-[#12211E]/25 text-[#12302B] focus:ring-[#12302B]/30"
                  />
                  Remember me
                </label>
                <Link
                  href="/forgot-password"
                  className="text-[13px] font-medium text-[#12302B] underline underline-offset-2"
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex h-11 items-center justify-center rounded-lg bg-[#12302B] text-[14px] font-medium text-white transition hover:bg-[#0E2622] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Logging in…' : 'Log in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

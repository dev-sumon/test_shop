// app/(auth)/register/page.tsx
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import BrandPanel from '@/components/auth/BrandPanel';
import { FormField, PasswordField } from '@/components/auth/FormField';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  }>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') ?? '');
    const email = String(form.get('email') ?? '');
    const password = String(form.get('password') ?? '');
    const confirmPassword = String(form.get('confirmPassword') ?? '');
    const terms = form.get('terms');

    const nextErrors: typeof errors = {};
    if (!name) nextErrors.name = 'Enter your full name.';
    if (!email) nextErrors.email = 'Enter your email address.';
    if (!password) nextErrors.password = 'Create a password.';
    else if (password.length < 8)
      nextErrors.password = 'Use at least 8 characters.';
    if (confirmPassword !== password)
      nextErrors.confirmPassword = "Passwords don't match.";
    if (!terms) nextErrors.terms = 'Accept the terms to continue.';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      // TODO: replace with your Laravel register endpoint
      // await api.post("/register", { name, email, password });
      await new Promise((r) => setTimeout(r, 900));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen">
      <BrandPanel
        variant="new"
        eyebrow="NEW HERE"
        headline="Start your line."
        subtext="One path, entirely yours — set up your account in under a minute."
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
            Create your account
          </h2>
          <p className="mt-1.5 text-[14px] text-[#12211E]/55">
            Already have one?{' '}
            <Link
              href="/login"
              className="font-medium text-[#12302B] underline underline-offset-2"
            >
              Log in
            </Link>
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 flex flex-col gap-5"
          >
            <FormField
              label="Full name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              error={errors.name}
            />
            <FormField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              error={errors.email}
            />
            <PasswordField
              label="Password"
              name="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              error={errors.password}
            />
            <PasswordField
              label="Confirm password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              error={errors.confirmPassword}
            />

            <div>
              <label className="flex items-start gap-2.5 text-[13px] text-[#12211E]/65">
                <input
                  type="checkbox"
                  name="terms"
                  className="mt-0.5 h-4 w-4 rounded border-[#12211E]/25 text-[#12302B] focus:ring-[#12302B]/30"
                />
                <span>
                  I agree to the{' '}
                  <Link
                    href="/terms"
                    className="font-medium text-[#12302B] underline underline-offset-2"
                  >
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/privacy"
                    className="font-medium text-[#12302B] underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.terms && (
                <p className="mt-1.5 text-[13px] text-red-500">
                  {errors.terms}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex h-11 items-center justify-center rounded-lg bg-[#12302B] text-[14px] font-medium text-white transition hover:bg-[#0E2622] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

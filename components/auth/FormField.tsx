// components/auth/FormField.tsx
'use client';

import { useId, useState, type InputHTMLAttributes } from 'react';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function FormField({
  label,
  error,
  id,
  className,
  ...props
}: FieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-[13px] font-medium text-[#12211E]"
      >
        {label}
      </label>
      <input
        id={inputId}
        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-[#12211E] placeholder:text-[#12211E]/35 outline-none transition focus:border-[#12302B] focus:ring-2 focus:ring-[#12302B]/15 ${
          error ? 'border-red-400' : 'border-[#12211E]/15'
        } ${className ?? ''}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-[13px] text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordField({
  label,
  error,
  id,
  className,
  ...props
}: FieldProps) {
  const [visible, setVisible] = useState(false);
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-[13px] font-medium text-[#12211E]"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          className={`w-full rounded-lg border bg-white px-3.5 py-2.5 pr-11 text-[15px] text-[#12211E] placeholder:text-[#12211E]/35 outline-none transition focus:border-[#12302B] focus:ring-2 focus:ring-[#12302B]/15 ${
            error ? 'border-red-400' : 'border-[#12211E]/15'
          } ${className ?? ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#12211E]/45 transition hover:bg-[#12211E]/5 hover:text-[#12211E]/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12302B]/30"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M3 3l18 18M10.6 10.6a2.5 2.5 0 003.5 3.5M6.6 6.7C4.3 8.2 2.7 10.4 2 12c1.3 3 5 7 10 7 1.8 0 3.4-.5 4.8-1.3M9.9 4.2A10.7 10.7 0 0112 4c5 0 8.7 4 10 7-.5 1.1-1.2 2.3-2.2 3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="12"
                cy="12"
                r="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-[13px] text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

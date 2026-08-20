// components/frontend/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const menus = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/' },
  { name: 'Product', href: '/products' },
  { name: 'Contact', href: '/' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? 'border-b border-[#12211E]/8 bg-[#F7F5F0]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-[#F7F5F0]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#12302B]/25">
            <div className="h-2 w-2 rounded-full bg-[#E8A33D]" />
          </div>
          <span className="font-mono text-[13px] tracking-[0.18em] text-[#12211E]/70">
            YOURAPP
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {menus.map((menu) => {
            const active = pathname === menu.href;
            return (
              <Link
                key={menu.href}
                href={menu.href}
                className={`relative py-1 text-[14px] font-medium transition-colors ${
                  active
                    ? 'text-[#12211E]'
                    : 'text-[#12211E]/55 hover:text-[#12211E]'
                }`}
              >
                {menu.name}
                {active && (
                  <span className="absolute -bottom-[1px] left-0 h-[2px] w-full rounded-full bg-[#E8A33D]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="text-[14px] font-medium text-[#12211E]/70 transition hover:text-[#12211E]"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="flex h-9 items-center rounded-lg bg-[#12302B] px-4 text-[14px] font-medium text-white transition hover:bg-[#0E2622]"
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md text-[#12211E] md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-[#12211E]/8 bg-[#F7F5F0] px-6 pb-6 md:hidden">
          <nav className="flex flex-col gap-1 pt-2">
            {menus.map((menu) => {
              const active = pathname === menu.href;
              return (
                <Link
                  key={menu.href}
                  href={menu.href}
                  className={`rounded-md px-2 py-2.5 text-[15px] font-medium ${
                    active
                      ? 'bg-[#12211E]/5 text-[#12211E]'
                      : 'text-[#12211E]/65'
                  }`}
                >
                  {menu.name}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#12211E]/8 pt-4">
            <Link
              href="/login"
              className="flex h-10 items-center justify-center rounded-lg border border-[#12211E]/15 text-[14px] font-medium text-[#12211E]"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="flex h-10 items-center justify-center rounded-lg bg-[#12302B] text-[14px] font-medium text-white"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

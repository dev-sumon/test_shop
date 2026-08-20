import Link from 'next/link';
import type { ReactNode } from 'react';

export default function ProductDetailLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F7F5F0]">
      <div className="mx-auto max-w-6xl px-6 py-6">
        <Link href="/products" className="flex w-fit items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#12302B]/25">
            <div className="h-2 w-2 rounded-full bg-[#E8A33D]" />
          </div>
          <span className="font-mono text-[13px] tracking-[0.18em] text-[#12211E]/60">
            YOURAPP
          </span>
        </Link>
      </div>
      {children}
    </div>
  );
}

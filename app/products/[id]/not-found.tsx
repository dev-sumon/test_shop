// app/products/[id]/not-found.tsx
import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-28 text-center">
      <div className="relative h-16 w-16">
        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 40 C 20 20, 44 44, 60 24"
            stroke="#E8A33D"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
        </svg>
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#12302B]/20">
          <div className="h-2.5 w-2.5 rounded-full bg-[#E8A33D]" />
        </div>
      </div>

      <p className="mt-8 font-mono text-[12px] tracking-[0.18em] text-[#E8A33D]">
        404
      </p>
      <h1 className="mt-3 font-serif text-[30px] leading-tight text-[#12211E]">
        This product doesn't exist.
      </h1>
      <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#12211E]/55">
        The line ends here — the product you're looking for was removed or never
        existed.
      </p>

      <Link
        href="/products"
        className="mt-8 flex h-11 items-center justify-center rounded-lg bg-[#12302B] px-6 text-[14px] font-medium text-white transition hover:bg-[#0E2622]"
      >
        Back to all products
      </Link>
    </div>
  );
}

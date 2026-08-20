
import { products } from '@/app/lib/products';
import Link from 'next/link';


export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-mono text-[12px] tracking-[0.18em] text-[#E8A33D]">
        CATALOG
      </p>
      <h1 className="mt-3 font-serif text-[36px] leading-tight text-[#12211E]">
        Products
      </h1>
      <p className="mt-2 max-w-md text-[15px] text-[#12211E]/55">
        A short list, kept short on purpose. Everything here earned its place.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="group block overflow-hidden rounded-xl border border-[#12211E]/10 bg-white transition hover:border-[#12302B]/30 hover:shadow-[0_16px_40px_-24px_rgba(18,33,30,0.35)]"
          >
            <div className="flex aspect-[4/3] items-center justify-center bg-[#F7F5F0]">
              <div className="h-10 w-10 rounded-full border border-[#12302B]/20 transition group-hover:border-[#E8A33D]/60">
                <div className="m-auto mt-[15px] h-2 w-2 rounded-full bg-[#E8A33D]" />
              </div>
            </div>
            <div className="p-5">
              <p className="text-[12px] font-medium tracking-wide text-[#12211E]/45">
                {p.category.toUpperCase()}
              </p>
              <h3 className="mt-1 text-[16px] font-medium text-[#12211E]">
                {p.name}
              </h3>
              <p className="mt-2 text-[14px] text-[#12211E]/60">${p.price}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Link to prove the not-found path while testing */}
      <p className="mt-10 text-[13px] text-[#12211E]/35">
        Testing tip: visit{' '}
        <Link
          href="/products/does-not-exist"
          className="underline underline-offset-2"
        >
          /products/does-not-exist
        </Link>{' '}
        to see the not-found page.
      </p>
    </div>
  );
}

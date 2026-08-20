
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProduct } from '@/app/lib/products';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24">
      <Link
        href="/products"
        className="mb-8 flex w-fit items-center gap-1.5 text-[13px] font-medium text-[#12211E]/55 transition hover:text-[#12211E]"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            d="M15 18l-6-6 6-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back to products
      </Link>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-[#12211E]/10 bg-white">
          <div className="h-16 w-16 rounded-full border border-[#12302B]/20">
            <div className="m-auto mt-[23px] h-3 w-3 rounded-full bg-[#E8A33D]" />
          </div>
        </div>

        <div>
          <p className="text-[12px] font-medium tracking-wide text-[#12211E]/45">
            {product.category.toUpperCase()}
          </p>
          <h1 className="mt-2 font-serif text-[34px] leading-tight text-[#12211E]">
            {product.name}
          </h1>
          <p className="mt-3 text-[20px] text-[#12211E]/70">${product.price}</p>

          <p className="mt-6 text-[15px] leading-relaxed text-[#12211E]/60">
            {product.description}
          </p>

          <ul className="mt-6 flex flex-col gap-2.5 border-t border-[#12211E]/8 pt-6">
            {product.details.map((d) => (
              <li
                key={d}
                className="flex items-start gap-2.5 text-[14px] text-[#12211E]/65"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E8A33D]" />
                {d}
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="mt-8 flex h-11 w-full items-center justify-center rounded-lg bg-[#12302B] text-[14px] font-medium text-white transition hover:bg-[#0E2622] sm:w-auto sm:px-8"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
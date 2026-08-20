// components/frontend/Footer.tsx
import Link from 'next/link';

const columns = [
  {
    title: 'Product',
    links: [
      { name: 'Overview', href: '/' },
      { name: 'Pricing', href: '/' },
      { name: 'Changelog', href: '/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/' },
      { name: 'Contact', href: '/' },
      { name: 'Careers', href: '/' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Terms', href: '/' },
      { name: 'Privacy', href: '/' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#12302B]">
      {/* Faint continuation of the contour-line signature used on auth screens */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 h-40 w-full opacity-[0.12]"
        viewBox="0 0 1200 200"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M -50 ${40 + i * 55} C 300 ${i * 20}, 600 ${
              120 + i * 30
            }, 1250 ${20 + i * 40}`}
            stroke="#E8A33D"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8A33D]/40">
                <div className="h-2 w-2 rounded-full bg-[#E8A33D]" />
              </div>
              <span className="font-mono text-[13px] tracking-[0.18em] text-[#F6F3EC]/80">
                YOURAPP
              </span>
            </Link>
            <p className="mt-4 max-w-[220px] text-[13px] leading-relaxed text-[#CFE0DA]/60">
              Built for teams who'd rather move than manage.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12px] font-medium tracking-[0.1em] text-[#CFE0DA]/45">
                {col.title.toUpperCase()}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[#CFE0DA]/75 transition hover:text-[#F6F3EC]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-[#F6F3EC]/10 pt-6 sm:flex-row">
          <p className="text-[12px] text-[#CFE0DA]/40">
            © {new Date().getFullYear()} YourApp. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#"
              aria-label="X (Twitter)"
              className="text-[#CFE0DA]/50 transition hover:text-[#F6F3EC]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="GitHub"
              className="text-[#CFE0DA]/50 transition hover:text-[#F6F3EC]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.46-1.19-1.11-1.51-1.11-1.51-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.55 2.36 1.11 2.94.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05a9.3 9.3 0 015 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0022 12.25C22 6.58 17.52 2 12 2z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-[#CFE0DA]/50 transition hover:text-[#F6F3EC]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 8.98h4v12H3v-12zm7 0h3.83v1.64h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v6.29h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.68h-4v-12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// app/(frontend)/page.tsx
import Link from 'next/link';

const features = [
  {
    title: 'Built for speed',
    body: 'Every screen loads in under a second. No spinners standing between your team and the work.',
  },
  {
    title: 'One source of truth',
    body: 'Data stays in sync across every role — no exports, no stale spreadsheets floating around.',
  },
  {
    title: 'Access that fits',
    body: 'Frontend, user, and admin each see exactly what they need. Nothing more, nothing hidden.',
  },
];

const steps = [
  {
    n: '01',
    title: 'Create your account',
    body: 'Sign up in under a minute — no credit card, no setup call.',
  },
  {
    n: '02',
    title: 'Bring your team in',
    body: 'Invite teammates and assign roles. Everyone starts on the right page.',
  },
  {
    n: '03',
    title: 'Start working',
    body: 'Your dashboard is ready from the first login — no blank-slate setup.',
  },
];

export default function Home() {
  return (
    <div className="bg-[#F7F5F0]">
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <svg
          className="pointer-events-none absolute inset-x-0 -top-10 h-[520px] w-full opacity-[0.35]"
          viewBox="0 0 1400 520"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M -100 ${120 + i * 90} C 300 ${40 + i * 60}, 900 ${
                220 + i * 40
              }, 1500 ${80 + i * 70}`}
              stroke="#12302B"
              strokeOpacity={0.08 + i * 0.02}
              strokeWidth="1"
            />
          ))}
        </svg>

        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-20 lg:pt-28">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-[#12211E]/12 bg-white px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E8A33D]" />
              <span className="text-[12px] font-medium tracking-wide text-[#12211E]/60">
                Now in open beta
              </span>
            </div>

            <h1 className="font-serif text-[44px] leading-[1.08] text-[#12211E] sm:text-[56px]">
              Every project starts
              <br />
              as a single line.
            </h1>

            <p className="mx-auto mt-5 max-w-md text-[16px] leading-relaxed text-[#12211E]/60">
              YourApp brings your team, your data, and your admin tools onto one
              connected path — from the first signup to the last report.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="flex h-11 items-center justify-center rounded-lg bg-[#12302B] px-6 text-[14px] font-medium text-white transition hover:bg-[#0E2622]"
              >
                Get started free
              </Link>
              <Link
                href="/"
                className="flex h-11 items-center justify-center rounded-lg border border-[#12211E]/15 px-6 text-[14px] font-medium text-[#12211E] transition hover:bg-[#12211E]/[0.03]"
              >
                See how it works
              </Link>
            </div>
          </div>

          {/* Signature visual: dashboard preview card the contour lines lead into */}
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-[#12211E]/10 bg-white shadow-[0_20px_60px_-20px_rgba(18,33,30,0.25)]">
              <div className="flex items-center gap-1.5 border-b border-[#12211E]/8 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E8A33D]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#12211E]/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#12211E]/15" />
              </div>
              <div className="grid grid-cols-3 gap-px bg-[#12211E]/8 p-px">
                <div className="col-span-1 bg-[#F7F5F0] p-5">
                  <div className="h-2 w-16 rounded-full bg-[#12211E]/15" />
                  <div className="mt-4 flex flex-col gap-2.5">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-2 w-full rounded-full bg-[#12211E]/8"
                      />
                    ))}
                  </div>
                </div>
                <div className="col-span-2 bg-white p-6">
                  <div className="h-2.5 w-24 rounded-full bg-[#12211E]/15" />
                  <div className="mt-5 flex items-end gap-2">
                    {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
                      <div
                        key={i}
                        className="w-full rounded-t-sm bg-[#12302B]/80"
                        style={{ height: `${h}px`, opacity: 0.5 + i * 0.06 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="border-t border-[#12211E]/8 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-md">
            <p className="font-mono text-[12px] tracking-[0.18em] text-[#E8A33D]">
              WHY YOURAPP
            </p>
            <h2 className="mt-3 font-serif text-[32px] leading-tight text-[#12211E]">
              Fewer tools. Clearer work.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {features.map((f) => (
              <div key={f.title}>
                <div className="h-8 w-8 rounded-full border border-[#12302B]/20">
                  <div className="m-auto mt-[11px] h-1.5 w-1.5 rounded-full bg-[#E8A33D]" />
                </div>
                <h3 className="mt-4 text-[17px] font-medium text-[#12211E]">
                  {f.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#12211E]/55">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="border-t border-[#12211E]/8">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-[12px] tracking-[0.18em] text-[#E8A33D]">
            GETTING STARTED
          </p>
          <h2 className="mt-3 font-serif text-[32px] leading-tight text-[#12211E]">
            Three steps in.
          </h2>

          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="relative">
                <span className="font-mono text-[13px] text-[#12211E]/30">
                  {s.n}
                </span>
                <h3 className="mt-3 text-[17px] font-medium text-[#12211E]">
                  {s.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#12211E]/55">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA band ---------- */}
      <section className="border-t border-[#12211E]/8 bg-[#12302B]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-16 text-center">
          <h2 className="font-serif text-[30px] leading-tight text-[#F6F3EC]">
            Ready to draw your line?
          </h2>
          <p className="max-w-sm text-[14px] text-[#CFE0DA]/70">
            Free to start. No credit card required.
          </p>
          <Link
            href="/register"
            className="flex h-11 items-center justify-center rounded-lg bg-[#E8A33D] px-6 text-[14px] font-medium text-[#12211E] transition hover:bg-[#F0B454]"
          >
            Create your account
          </Link>
        </div>
      </section>
    </div>
  );
}

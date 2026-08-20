// components/auth/BrandPanel.tsx
'use client';

type BrandPanelProps = {
  eyebrow: string;
  headline: string;
  subtext: string;
  /** 0 = tightest contour cluster (register/new), 1 = widest (login/returning) */
  variant: 'new' | 'returning';
};

export default function BrandPanel({
  eyebrow,
  headline,
  subtext,
  variant,
}: BrandPanelProps) {
  const isReturning = variant === 'returning';

  return (
    <div className="relative hidden lg:flex lg:w-[46%] flex-col justify-between overflow-hidden bg-[#12302B] px-14 py-12">
      {/* Signature: hand-drawn contour lines, standing in for a "path" — tight & new, or wide & returning */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.55]"
        viewBox="0 0 600 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const spread = isReturning ? 40 + i * 46 : 18 + i * 16;
          const cx = 470;
          const cy = 260 + i * 70;
          return (
            <path
              key={i}
              d={`M -40 ${cy} C ${cx - spread * 3} ${cy - spread}, ${
                cx - spread
              } ${cy + spread}, ${cx + 160} ${cy - spread * 0.4}`}
              stroke="#E8A33D"
              strokeOpacity={0.14 + i * 0.02}
              strokeWidth="1"
              className="motion-safe:animate-[dash_18s_linear_infinite]"
              style={{ animationDelay: `${i * -1.4}s` }}
            />
          );
        })}
      </svg>

      <style>{`
        @keyframes dash {
          0% { transform: translateX(0px); }
          50% { transform: translateX(14px); }
          100% { transform: translateX(0px); }
        }
      `}</style>

      <div className="relative z-10 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8A33D]/40">
          <div className="h-2 w-2 rounded-full bg-[#E8A33D]" />
        </div>
        <span className="font-mono text-[13px] tracking-[0.18em] text-[#CFE0DA]/70">
          YOURAPP
        </span>
      </div>

      <div className="relative z-10 max-w-sm">
        <p className="mb-4 font-mono text-[12px] tracking-[0.22em] text-[#E8A33D]">
          {eyebrow}
        </p>
        <h1 className="font-serif text-[42px] leading-[1.08] text-[#F6F3EC]">
          {headline}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[#CFE0DA]/75">
          {subtext}
        </p>
      </div>

      <p className="relative z-10 text-[12px] text-[#CFE0DA]/40">
        © {new Date().getFullYear()} YourApp. All rights reserved.
      </p>
    </div>
  );
}

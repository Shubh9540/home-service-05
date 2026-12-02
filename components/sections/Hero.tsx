import Image from 'next/image';
import { HomeServiceLeakguardHeroData } from '@/types/templates.types';

interface HeroProps {
  data: HomeServiceLeakguardHeroData;
}

export function Hero({ data }: HeroProps) {
  return (
    <section className="pt-6 pb-10 lg:pt-10 lg:pb-14 bg-[var(--color-bg-main)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch relative">
          {/* Left Navy Content Card */}
          <div className="lg:col-span-6 rounded-2xl bg-[var(--color-primary)] p-8 sm:p-11 lg:p-14 flex flex-col justify-center text-white relative overflow-hidden">
            {/* Subtle Geometric Diagonal Accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rotate-45 bg-white/[0.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rotate-45 bg-white/[0.03]"
            />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/60 bg-white/5 px-5 py-2 text-sm sm:text-base font-medium text-white mb-6">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                <span>{data.badgeText}</span>
              </div>

              <h1 className="font-display-title text-4xl sm:text-5xl lg:text-[62px] font-extrabold leading-[1.08] tracking-tight">
                <span className="block text-white">{data.titleLine1}</span>
                <span className="block text-[var(--color-accent)]">
                  {data.titleLine2Accent}
                </span>
                <span className="block text-white">{data.titleLine3}</span>
              </h1>

              <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-white/85">
                {data.description}
              </p>
            </div>
          </div>

          {/* Right Full-Color Roofer Image */}
          <div className="lg:col-span-6 rounded-2xl overflow-hidden relative min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] shadow-md">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              unoptimized
              priority
              className="object-cover"
            />
          </div>

          {/* Center Overlapping Seal Badge */}
          <div className="hidden lg:flex absolute left-1/2 -bottom-8 -translate-x-1/2 z-20 h-36 w-36 rounded-full bg-white shadow-xl border-4 border-[var(--color-bg-main)] items-center justify-center">
            <svg
              viewBox="0 0 160 160"
              className="h-full w-full"
              role="img"
              aria-label={`${data.sealTopText} ${data.sealBottomText}`}
            >
              <defs>
                <path
                  id="sealTopArc"
                  d="M 22,80 A 58,58 0 1,1 138,80"
                />
                <path
                  id="sealBottomArc"
                  d="M 18,84 A 62,62 0 0,0 142,84"
                />
              </defs>

              {/* Rotating Outer Text & Stars Ring */}
              <g className="animate-seal-spin">
                <text
                  fill="var(--color-primary-deep)"
                  fontSize="13.5"
                  fontWeight="800"
                  letterSpacing="1.4"
                >
                  <textPath
                    href="#sealTopArc"
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    {data.sealTopText}
                  </textPath>
                </text>

                <text
                  fill="var(--color-primary-deep)"
                  fontSize="12.5"
                  fontWeight="800"
                  letterSpacing="1.2"
                >
                  <textPath
                    href="#sealBottomArc"
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    {data.sealBottomText}
                  </textPath>
                </text>

                <polygon
                  points="21,74 23,79 28,79 24,82 25.5,87 21,84 16.5,87 18,82 14,79 19,79"
                  fill="var(--color-accent)"
                />
                <polygon
                  points="139,74 141,79 146,79 142,82 143.5,87 139,84 134.5,87 136,82 132,79 137,79"
                  fill="var(--color-accent)"
                />
              </g>

              {/* Center Roof + Window */}
              <path
                d="M 52,76 L 80,52 L 108,76"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="60"
                y="54"
                width="5"
                height="10"
                fill="var(--color-primary)"
              />
              <g fill="var(--color-primary)">
                <rect x="64" y="75" width="3.5" height="3.5" rx="0.5" />
                <rect x="69" y="75" width="3.5" height="3.5" rx="0.5" />
                <rect x="64" y="80" width="3.5" height="3.5" rx="0.5" />
                <rect x="69" y="80" width="3.5" height="3.5" rx="0.5" />
              </g>

              {/* Blue Water Droplet */}
              <path
                d="M 83,68 C 83,68 73,82 73,89 A 10,10 0 0,0 93,89 C 93,82 83,68 83,68 Z"
                fill="#0284c7"
                stroke="var(--color-primary)"
                strokeWidth="2.5"
              />
              <path
                d="M 79,88 A 4,5 0 0,0 82,93"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Gold Bottom Swoosh */}
              <path
                d="M 54,100 Q 80,116 106,100 Q 80,110 54,100 Z"
                fill="var(--color-accent)"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

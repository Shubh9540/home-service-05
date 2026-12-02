import Image from 'next/image';
import type { ReactNode } from 'react';
import {
  FaHardHat,
  FaLayerGroup,
  FaAward,
  FaShieldAlt,
} from 'react-icons/fa';
import {
  HomeServiceLeakguardWhyChooseUsData,
  HomeServiceLeakguardWhyChooseUsItem,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: HomeServiceLeakguardWhyChooseUsData;
}

const ICON_MAP: Record<HomeServiceLeakguardWhyChooseUsItem['icon'], ReactNode> = {
  team: <FaHardHat className="h-6 w-6" />,
  materials: <FaLayerGroup className="h-6 w-6" />,
  reliability: <FaAward className="h-6 w-6" />,
  protection: <FaShieldAlt className="h-6 w-6" />,
};

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
      className="relative bg-[var(--color-primary)] text-white overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left House Image with Full Diagonal Yellow + Navy Edge on Desktop */}
        <div className="relative lg:col-span-6 min-h-[260px] sm:min-h-[340px] lg:min-h-[480px]">
          <Image
            src={data.image}
            alt={data.imageAlt}
            fill
            unoptimized
            className="object-cover"
          />
          {/* Yellow Diagonal Stripe */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-[var(--color-accent)]"
            style={{ clipPath: 'polygon(78% 0, 100% 0, 22% 100%, 0% 100%)' }}
          />
          {/* Solid Navy Cut overlapping into right panel to eliminate subpixel seam */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 -right-1 w-[100px] bg-[var(--color-primary)]"
            style={{ clipPath: 'polygon(88% 0, 100% 0, 100% 100%, 12% 100%)' }}
          />
        </div>

        {/* Right Navy Content Panel */}
        <div className="lg:col-span-6 py-8 lg:py-14 px-4 sm:px-8 lg:pl-6 lg:pr-12 flex flex-col justify-center">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-accent)] mb-2">
            <span className="h-[2px] w-6 bg-[var(--color-accent)]" />
            <span>{data.eyebrow}</span>
          </div>

          <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.35]">
            <span className="block text-white">{data.titleLine1}</span>
            <span className="block mt-1.5 text-[var(--color-accent)]">
              {data.titleAccent}
            </span>
          </h2>

          <p className="mt-3 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
            {data.description}
          </p>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.items.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className={`flex items-start gap-4 ${
                  idx < 2 ? 'sm:pb-5 sm:border-b sm:border-white/10' : ''
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)] text-[var(--color-primary-deep)] shadow-sm">
                  {ICON_MAP[item.icon]}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-[15px] text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import { HomeServiceLeakguardServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: HomeServiceLeakguardServicesData;
}

export function Services({ data }: ServicesProps) {
  return (
    <section
      id="services"
      className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-[1px] w-10 sm:w-14 bg-[var(--color-border)]" />
            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[var(--color-heading)]">
              {data.titlePrefix}{' '}
              <span className="text-[var(--color-accent)]">
                {data.titleAccent}
              </span>
            </h2>
            <span className="h-[1px] w-10 sm:w-14 bg-[var(--color-border)]" />
          </div>
          <p className="mt-3 text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* 6-Card Clickable Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {data.items.map((item, idx) => (
            <Link
              key={`${item.id}-${idx}`}
              href="/#contact"
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md border border-[var(--color-border)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Bottom navy shade for text legibility keeping upper photo full-color */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-95"
                style={{
                  background:
                    'linear-gradient(to top, rgba(6, 30, 60, 0.96) 0%, rgba(6, 30, 60, 0.75) 38%, rgba(6, 30, 60, 0.15) 62%, rgba(6, 30, 60, 0) 78%)',
                }}
              />

              {/* Top-Right Number Pill */}
              <span className="absolute top-3.5 right-3.5 rounded-lg bg-white/25 backdrop-blur-md px-2.5 py-1 text-xs font-bold text-white border border-white/25 transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-primary-deep)] group-hover:border-[var(--color-accent)]">
                {item.number}
              </span>

              {/* Bottom Content with Yellow Accent Bar */}
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-lg sm:text-xl font-bold leading-snug">
                  {item.title}
                </h3>
                <span className="my-2.5 block h-1.5 w-12 rounded-full bg-[var(--color-accent)] transition-all duration-300 group-hover:w-20" />
                <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

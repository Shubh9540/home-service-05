'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  FaQuoteLeft,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';
import { HomeServiceLeakguardTestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: HomeServiceLeakguardTestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const [startIdx, setStartIdx] = useState(0);
  const visibleCount = 2;
  const isSlider = data.items.length > visibleCount;

  const displayedItems = isSlider
    ? Array.from({ length: visibleCount }, (_, offset) => {
        const index = (startIdx + offset) % data.items.length;
        return data.items[index];
      })
    : data.items;

  const handlePrev = () => {
    setStartIdx(
      (prev) => (prev - 1 + data.items.length) % data.items.length
    );
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev + 1) % data.items.length);
  };

  return (
    <section
      id="testimonials"
      className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <div className="flex items-center justify-center gap-3 text-sm font-semibold text-[var(--color-text-muted)] mb-2">
            <span className="h-[1px] w-8 bg-[var(--color-border)]" />
            <span>{data.eyebrow}</span>
            <span className="h-[1px] w-8 bg-[var(--color-border)]" />
          </div>
          <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[var(--color-heading)]">
            {data.titlePrefix}{' '}
            <span className="text-[var(--color-accent)]">
              {data.titleAccent}
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* Left Intro + Right Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-4">
            <FaQuoteLeft className="h-10 w-10 text-[var(--color-accent)] mb-4" />
            <h3 className="font-display-title text-2xl sm:text-[28px] font-bold text-[var(--color-heading)] leading-snug">
              {data.sideHeading}
            </h3>
            <div className="my-5 h-[1px] w-full bg-[var(--color-border)]" />
            <p className="text-base text-[var(--color-text-muted)] leading-relaxed">
              {data.sideDescription}
            </p>

            {isSlider && (
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={data.prevLabel}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-white transition"
                >
                  <FaChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={data.nextLabel}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-white transition"
                >
                  <FaChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {displayedItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-7 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[var(--color-accent)]">
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <FaStar key={`${item.id}-star-${sIdx}`} className="h-5 w-5" />
                    ))}
                  </div>
                  <p className="mt-4 text-base text-[var(--color-text)] leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-[var(--color-heading)]">
                      {item.name}
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {item.role}
                    </p>
                  </div>
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--color-border)]">
                    <Image
                      src={item.avatar}
                      alt={item.avatarAlt}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

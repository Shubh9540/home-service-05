'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaPhoneAlt, FaPlus, FaMinus } from 'react-icons/fa';
import { HomeServiceLeakguardFaqData } from '@/types/templates.types';

interface FaqProps {
  data: HomeServiceLeakguardFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openId, setOpenId] = useState<string>(data.items[0]?.id ?? '');

  return (
    <section
      id="faqs"
      className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Roofer Photo (Slanted Rhombus Frame) + Support CTA Box */}
          <div className="lg:col-span-5 relative px-3 sm:px-5 pb-4 lg:pb-10">
            <div className="relative">
              {/* Yellow Slanted Rhombus Backdrop */}
              <div
                aria-hidden="true"
                className="absolute top-12 -bottom-4 -left-3 right-16 rounded-[28px] bg-[var(--color-accent)] -skew-x-[7deg]"
              />
              {/* Slanted Rhombus Image Container with Counter-Skewed Upright Photo */}
              <div className="relative aspect-[4/5] lg:aspect-auto lg:h-[510px] w-full overflow-hidden rounded-[28px] shadow-lg border-4 border-white -skew-x-[7deg]">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  unoptimized
                  className="object-cover scale-[1.16] skew-x-[7deg]"
                />
              </div>
            </div>

            <div className="mt-4 lg:mt-0 lg:absolute lg:bottom-0 lg:right-2 rounded-2xl bg-[var(--color-primary)] text-white p-6 shadow-xl border-4 border-white max-w-[310px] z-10">
              <h3 className="text-lg font-bold text-white">
                {data.ctaTitle}
              </h3>
              <p className="mt-1 text-sm text-white/80 leading-relaxed">
                {data.ctaDescription}
              </p>
              <a
                href={data.ctaHref}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-bold text-[var(--color-primary-deep)] hover:brightness-105 transition"
              >
                <FaPhoneAlt className="h-3.5 w-3.5" />
                <span>{data.ctaPhone}</span>
              </a>
            </div>
          </div>

          {/* Right FAQ Accordion */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-[var(--color-heading)] mb-2">
              <span className="h-[2px] w-6 bg-[var(--color-accent)]" />
              <span>{data.eyebrow}</span>
            </div>

            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.35] text-[var(--color-heading)]">
              <span className="block">{data.titlePrefix}</span>
              <span className="block mt-1.5 text-[var(--color-accent)]">
                {data.titleAccent}
              </span>
            </h2>

            <p className="mt-3 text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed">
              {data.description}
            </p>

            <div className="mt-6 space-y-3">
              {data.items.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={`${item.id}-${idx}`}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-base sm:text-[17px] font-semibold transition-colors ${
                        isOpen
                          ? 'bg-[var(--color-primary)] text-white'
                          : 'bg-white text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)]'
                      }`}
                    >
                      <span>{item.question}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          isOpen
                            ? 'bg-white text-[var(--color-primary)]'
                            : 'bg-[var(--color-bg-soft)] text-[var(--color-heading)]'
                        }`}
                      >
                        {isOpen ? (
                          <FaMinus className="h-2.5 w-2.5" />
                        ) : (
                          <FaPlus className="h-2.5 w-2.5" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 py-4 text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed border-t border-[var(--color-border)] bg-white">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

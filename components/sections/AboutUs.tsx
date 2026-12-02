'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FaHome } from 'react-icons/fa';
import { HomeServiceLeakguardAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: HomeServiceLeakguardAboutUsData;
}

function parseStatValue(raw: string): {
  target: number;
  decimals: number;
  suffix: string;
} {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { target: 0, decimals: 0, suffix: raw };
  }
  const numStr = match[1];
  const suffix = match[2] ?? '';
  const dotIdx = numStr.indexOf('.');
  const decimals = dotIdx === -1 ? 0 : numStr.length - dotIdx - 1;
  return {
    target: parseFloat(numStr),
    decimals,
    suffix,
  };
}

function AnimatedStatValue({
  value,
  shouldAnimate,
}: {
  value: string;
  shouldAnimate: boolean;
}) {
  const { target, decimals, suffix } = parseStatValue(value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;
    let frameId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, target]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span className="font-display-title italic text-3xl sm:text-4xl font-extrabold text-[var(--color-heading)]">
      {formatted}
      {suffix}
    </span>
  );
}

export function AboutUs({ data }: AboutUsProps) {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-8 lg:mb-10">
          {/* Far Left Eyebrow */}
          <div className="lg:col-span-2 pt-2">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-heading)]">
              <FaHome className="h-4 w-4 text-[var(--color-accent)] shrink-0" />
              <span>{data.eyebrow}</span>
            </div>
          </div>

          {/* Center Copy */}
          <div className="lg:col-span-5">
            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.28] tracking-tight text-[var(--color-heading)]">
              <span className="block">{data.titlePrefix}</span>
              <span className="block">
                <span className="italic text-[var(--color-accent)]">
                  {data.titleAccent}
                </span>
                <span className="text-[var(--color-heading)]">.</span>
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[var(--color-text)]">
              {data.description}
            </p>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg border border-[var(--color-border)]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Working Counter Stats Bar aligned from content start to image end */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div
            ref={statsRef}
            className="lg:col-start-3 lg:col-span-10 grid grid-cols-2 lg:grid-cols-4 gap-y-6 pt-4"
          >
            {data.stats.map((stat, idx) => (
              <div
                key={`${stat.id}-${idx}`}
                className="flex flex-col items-center text-center px-4 py-2 border-l border-[var(--color-border)] first:border-l-0 lg:first:border-l lg:last:border-r"
              >
                <AnimatedStatValue value={stat.value} shouldAnimate={inView} />
                <span className="mt-1.5 text-xs sm:text-sm text-[var(--color-text-muted)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

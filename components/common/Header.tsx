'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HiMenu, HiX } from 'react-icons/hi';
import { HomeServiceLeakguardHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: HomeServiceLeakguardHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-primary)] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-[80px] flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src={data.logo}
            alt={data.logoAlt}
            width={220}
            height={64}
            unoptimized
            priority
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {data.navLinks.map((item, idx) => (
            <Link
              key={`${item.id}-${idx}`}
              href={item.href}
              className="text-sm font-medium text-white/90 hover:text-[var(--color-accent)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={data.ctaHref}
            className="hidden lg:inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--color-primary-deep)] hover:brightness-105 transition whitespace-nowrap"
          >
            {data.ctaLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 transition"
          >
            {mobileOpen ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[var(--color-primary-dark)] border-t border-white/10 px-4 py-4">
          <nav className="flex flex-col gap-3">
            {data.navLinks.map((item, idx) => (
              <Link
                key={`mobile-${item.id}-${idx}`}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-white/90 hover:text-[var(--color-accent)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={data.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--color-primary-deep)]"
            >
              {data.ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

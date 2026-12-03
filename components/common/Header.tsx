'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HiMenu, HiX } from 'react-icons/hi';
import { HomeServiceLeakguardHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: HomeServiceLeakguardHeaderData;
}

function extractSectionId(href: string): string | null {
  const hashIdx = href.indexOf('#');
  if (hashIdx === -1) return null;
  const id = href.slice(hashIdx + 1).trim();
  return id || null;
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('/');

  useEffect(() => {
    const trackedHrefs = [
      ...data.navLinks.map((item) => item.href),
      data.ctaHref,
    ];

    const sectionEntries = trackedHrefs
      .map((href) => ({ href, id: extractSectionId(href) }))
      .filter((entry): entry is { href: string; id: string } =>
        Boolean(entry.id)
      );

    const updateActiveOnScroll = () => {
      if (window.scrollY < 120) {
        setActiveHref('/');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom && sectionEntries.length > 0) {
        setActiveHref(sectionEntries[sectionEntries.length - 1].href);
        return;
      }

      let currentHref = '/';
      const headerOffset = 150;

      for (const entry of sectionEntries) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= headerOffset) {
          currentHref = entry.href;
        }
      }

      setActiveHref(currentHref);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    window.addEventListener('hashchange', updateActiveOnScroll);

    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll);
      window.removeEventListener('hashchange', updateActiveOnScroll);
    };
  }, [data.navLinks, data.ctaHref]);

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  const isContactActive = activeHref === data.ctaHref;

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-primary)] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-[80px] flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => handleLinkClick('/')}
          className="flex items-center shrink-0"
        >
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
          {data.navLinks.map((item, idx) => {
            const isActive = activeHref === item.href;
            return (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[var(--color-accent)] font-semibold'
                    : 'text-white/90 hover:text-[var(--color-accent)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--color-accent)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={data.ctaHref}
            onClick={() => handleLinkClick(data.ctaHref)}
            aria-current={isContactActive ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition-all whitespace-nowrap ${
              isContactActive
                ? 'bg-[var(--color-accent)] text-[var(--color-primary-deep)] ring-2 ring-white ring-offset-2 ring-offset-[var(--color-primary)] shadow-[0_0_14px_rgba(245,184,29,0.5)]'
                : 'bg-[var(--color-accent)] text-[var(--color-primary-deep)] hover:brightness-105'
            }`}
          >
            {data.ctaLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 transition"
          >
            {mobileOpen ? (
              <HiX className="h-6 w-6" />
            ) : (
              <HiMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[var(--color-primary-dark)] border-t border-white/10 px-4 py-4">
          <nav className="flex flex-col gap-3">
            {data.navLinks.map((item, idx) => {
              const isActive = activeHref === item.href;
              return (
                <Link
                  key={`mobile-${item.id}-${idx}`}
                  href={item.href}
                  onClick={() => handleLinkClick(item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--color-accent)] font-semibold'
                      : 'text-white/90 hover:text-[var(--color-accent)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={data.ctaHref}
              onClick={() => handleLinkClick(data.ctaHref)}
              aria-current={isContactActive ? 'page' : undefined}
              className={`mt-2 inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--color-primary-deep)] transition-all ${
                isContactActive
                  ? 'ring-2 ring-white ring-offset-2 ring-offset-[var(--color-primary-dark)]'
                  : ''
              }`}
            >
              {data.ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronRight,
} from 'react-icons/fa';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

const SOCIAL_ICON_MAP: Record<SocialLinkItem['platform'], ReactNode> = {
  facebook: <FaFacebookF className="h-4 w-4" />,
  instagram: <FaInstagram className="h-4 w-4" />,
  youtube: <FaYoutube className="h-4 w-4" />,
  linkedin: <FaLinkedinIn className="h-4 w-4" />,
};

export function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-[var(--color-primary-deep)] text-white pt-12 pb-6 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Top Brand + Social Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div className="max-w-lg">
            <Link href="/" className="inline-block">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={280}
                height={82}
                unoptimized
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
              {data.description}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/75 mb-3">
              {data.followUsLabel}
            </p>
            <div className="flex items-center gap-3">
              {data.socialLinks.map((item, idx) => (
                <a
                  key={`${item.id}-${idx}`}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-primary-deep)] hover:bg-[var(--color-accent)] transition-colors"
                >
                  {SOCIAL_ICON_MAP[item.platform]}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Links, Contact & Address with Vertical Dividers */}
        <div className="py-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 border-b border-white/15">
          <div className="lg:col-span-5">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4">
              {data.quickLinksTitle}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {data.quickLinks.map((link, idx) => (
                <li key={`${link.id}-${idx}`}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm sm:text-base text-white/80 hover:text-[var(--color-accent)] transition-colors"
                  >
                    <FaChevronRight className="h-3 w-3 text-[var(--color-accent)] shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4">
              {data.contactTitle}
            </h3>
            <div className="space-y-3.5">
              <a
                href={data.phoneHref}
                className="flex items-center gap-3 text-sm sm:text-base text-white/85 hover:text-[var(--color-accent)] transition-colors"
              >
                <FaPhoneAlt className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{data.phone}</span>
              </a>
              <a
                href={data.emailHref}
                className="flex items-center gap-3 text-sm sm:text-base text-white/85 hover:text-[var(--color-accent)] transition-colors"
              >
                <FaEnvelope className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                <span>{data.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 lg:border-l lg:border-white/15 lg:pl-8">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4">
              {data.addressTitle}
            </h3>
            <div className="flex items-start gap-3 text-sm sm:text-base text-white/85">
              <FaMapMarkerAlt className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-1" />
              <span className="leading-relaxed">{data.address}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Powered By */}
        <div className="pt-6 text-center text-sm text-white/70">
          <span>
            {data.copyrightPrefix} {data.copyrightBrand} {data.copyrightSuffix} |{' '}
            {data.poweredByPrefix}{' '}
          </span>
          <a
            href={data.poweredByHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--color-accent)] hover:underline"
          >
            {data.poweredByLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}

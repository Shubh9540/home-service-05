'use client';

import { useState, type FormEvent } from 'react';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaLock,
  FaCheckCircle,
  FaRegCalendarCheck,
} from 'react-icons/fa';
import { HomeServiceLeakguardContactData } from '@/types/templates.types';

interface ContactProps {
  data: HomeServiceLeakguardContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Contact Info */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--color-heading)] mb-3">
              <FaPhoneAlt className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              <span>{data.eyebrow}</span>
            </div>

            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.35] text-[var(--color-heading)]">
              <span className="block">{data.titlePrefix}</span>
              <span className="block mt-1.5 text-[var(--color-accent)]">
                {data.titleAccent}
              </span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed max-w-lg">
              {data.description}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={data.phoneHref}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]/70 p-4 flex items-center gap-3.5 hover:border-[var(--color-primary)] transition"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-accent)]">
                  <FaPhoneAlt className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-sm text-[var(--color-text-muted)]">
                    {data.phoneLabel}
                  </span>
                  <span className="block text-base font-bold text-[var(--color-heading)]">
                    {data.phone}
                  </span>
                </div>
              </a>

              <a
                href={data.emailHref}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]/70 p-4 flex items-center gap-3.5 hover:border-[var(--color-primary)] transition"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-accent)]">
                  <FaEnvelope className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-sm text-[var(--color-text-muted)]">
                    {data.emailLabel}
                  </span>
                  <span className="block text-base font-bold text-[var(--color-heading)]">
                    {data.email}
                  </span>
                </div>
              </a>

              <div className="sm:col-span-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]/70 p-4 flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[var(--color-accent)]">
                  <FaMapMarkerAlt className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-sm text-[var(--color-text-muted)]">
                    {data.officeLabel}
                  </span>
                  <span className="block text-base font-bold text-[var(--color-heading)]">
                    {data.officeAddress}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold text-white shadow-md ml-6 -mb-5 relative z-10">
              <FaRegCalendarCheck className="h-4 w-4 text-[var(--color-accent)]" />
              <span>{data.formBadge}</span>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] border-t-4 border-t-[var(--color-accent)] bg-[var(--color-card)] px-6 pb-6 pt-9 sm:px-8 sm:pb-8 sm:pt-10 shadow-lg">
              {submitted ? (
                <div className="py-10 text-center">
                  <FaCheckCircle className="mx-auto h-12 w-12 text-[var(--color-accent)] mb-3" />
                  <h3 className="text-xl font-bold text-[var(--color-heading)]">
                    {data.successTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)] max-w-md mx-auto">
                    {data.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)] transition"
                  >
                    {data.resetLabel}
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display-title text-2xl sm:text-[28px] font-bold text-[var(--color-heading)]">
                    {data.formTitlePrefix}{' '}
                    <span className="text-[var(--color-accent)]">
                      {data.formTitleAccent}
                    </span>
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-[var(--color-text-muted)]">
                    {data.formSubtitle}
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[var(--color-heading)] mb-1.5"
                        >
                          {data.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={data.namePlaceholder}
                          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-3.5 py-2.5 text-base text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-[var(--color-heading)] mb-1.5"
                        >
                          {data.emailInputLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={data.emailPlaceholder}
                          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-3.5 py-2.5 text-base text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[var(--color-heading)] mb-1.5"
                      >
                        {data.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={data.messagePlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-3.5 py-2.5 text-base text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-between rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-base font-bold text-[var(--color-primary-deep)] hover:brightness-105 transition"
                    >
                      <span>{data.submitLabel}</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary-deep)] text-white">
                        <FaArrowRight className="h-3 w-3" />
                      </span>
                    </button>

                    <div className="flex items-center justify-center gap-2 text-xs text-[var(--color-text-muted)] pt-1">
                      <FaLock className="h-3 w-3 text-[var(--color-accent)]" />
                      <span>{data.privacyNote}</span>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

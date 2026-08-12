'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { useState, type FormEvent } from 'react';
import { SITE, QUICK_LINKS, DEVELOPER } from '@/lib/data';
import BrandIcon, { type BrandKind } from './BrandIcon';
import { PaymentRow } from './PaymentLogos';

export default function Footer() {
  const [email, setEmail] = useState('');

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    toast.success('ده ديمو للعرض فقط');
    setEmail('');
  };

  return (
    <footer className="mt-16 border-t border-line bg-white">
      {/* Four columns */}
      <div className="mx-auto max-w-[1440px] px-4 py-12">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-ink">اشترك في نشرتنا</h3>
            <p className="mb-3 text-sm text-ink-mute">
              اشترك ليصلك جديد العروض والخصومات الحصرية.
            </p>
            <form onSubmit={subscribe} className="space-y-2">
              <label htmlFor="newsletter-email" className="sr-only">
                البريد الإلكتروني
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="بريدك الإلكتروني"
                className="w-full rounded-full border border-line bg-surface-soft px-4 py-2.5 text-sm text-ink outline-none transition-shadow duration-200 focus:shadow-focus"
              />
              <button
                type="submit"
                className="min-h-[44px] w-full cursor-pointer rounded-full bg-black py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand"
              >
                اشتراك
              </button>
            </form>
          </div>

          {/* Policies */}
          <nav aria-label="السياسات">
            <h3 className="mb-4 text-sm font-semibold text-ink">السياسات</h3>
            <ul className="space-y-2.5 text-sm text-ink-mute">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="cursor-pointer transition-colors duration-200 hover:text-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact information */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-ink">معلومات التواصل</h3>
            <ul className="space-y-2.5 text-sm text-ink-mute">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-ink" aria-hidden="true" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-ink" aria-hidden="true" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="cursor-pointer break-all transition-colors duration-200 hover:text-brand"
                >
                  {SITE.emailDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-ink" aria-hidden="true" />
                <a
                  href={`tel:${SITE.phoneTel}`}
                  className="cursor-pointer transition-colors duration-200 hover:text-brand"
                >
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-ink">تابعنا</h3>
            <div className="flex items-center gap-2.5">
              {SITE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-black hover:bg-black hover:text-white"
                >
                  <BrandIcon kind={s.label.toLowerCase() as BrandKind} size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row">
          <p className="text-xs text-ink-mute">© 2026, صيدلية ديمو</p>
          <PaymentRow />
        </div>
      </div>

      {/* Developer credit */}
      <div className="bg-black text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-8">
          <div className="flex flex-col items-center text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/60">
              تصميم وتطوير
            </span>
            <a
              href={DEVELOPER.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 cursor-pointer font-display text-xl font-semibold tracking-tight text-white transition-colors duration-200 hover:text-white/70 sm:text-2xl"
            >
              {DEVELOPER.name}
            </a>
            <span className="mt-1 text-xs font-medium text-white/60">
              {DEVELOPER.role}
            </span>

            <div className="mt-5 flex items-center justify-center gap-2.5">
              {DEVELOPER.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/20 text-white transition-colors duration-200 hover:bg-white hover:text-black"
                >
                  <BrandIcon kind={s.kind as BrandKind} size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

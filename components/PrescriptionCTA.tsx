import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Truck, Upload } from 'lucide-react';

const CHIPS = [
  { icon: ShieldCheck, label: 'مراجعة صيدلي مرخّص' },
  { icon: Truck, label: 'توصيل سريع للمنزل' },
];

const STEPS = [
  'صوّر الروشتة',
  'الصيدلي يراجعها',
  'يوصلك البيت',
];

/**
 * The live site's "Upload Your Prescription" panel.
 *
 * The original art is a 1MB AI render of a white sheet on a grey gradient with
 * a cyan accent — on a black panel it reads as a broken white patch, and the
 * cyan is nowhere in our palette. The sheet is drawn in markup instead: on
 * brand, crisp at any size, and no image request at all.
 */
export default function PrescriptionCTA() {
  return (
    <section aria-labelledby="prescription-cta" className="mx-auto max-w-[1440px] px-4 py-12">
      <div className="relative isolate overflow-hidden rounded-[10px] bg-black text-white">
        {/* Brand glow anchored behind the artwork */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 start-[-6rem] -z-10 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C4301C 0%, transparent 70%)' }}
        />

        <div className="grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14 lg:p-14">
          {/* ---------------------------------------------------------- copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand px-3.5 py-1.5 text-[11px] font-semibold tracking-wide">
              <Upload size={13} aria-hidden="true" />
              خدمة الروشتة
            </span>

            <h2
              id="prescription-cta"
              className="mt-4 text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl"
            >
              ارفع روشتتك
              <span className="mt-1 block text-white/45">واحنا نكمّل الباقي</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
              سريع وآمن واحترافي. ارفع صورة الروشتة وفريق الصيادلة هيراجعها ويجهّز
              طلبك ويوصّله لحد باب البيت.
            </p>

            {/* Numbered steps */}
            <ol className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3">
              {STEPS.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/20 text-xs font-semibold text-white/80">
                      {i + 1}
                    </span>
                    <span className="text-sm text-white/85">{step}</span>
                  </span>
                  {i < STEPS.length - 1 && (
                    <ArrowLeft size={14} aria-hidden="true" className="text-white/25" />
                  )}
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/prescription"
                className="group flex min-h-[52px] items-center gap-2.5 rounded-full bg-white px-8 text-sm font-semibold text-black transition-transform duration-200 hover:-translate-y-0.5"
              >
                ابدأ الآن
                <ArrowLeft
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
              </Link>

              <ul className="flex flex-wrap gap-2">
                {CHIPS.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 px-4 text-xs text-white/70"
                  >
                    <Icon size={14} aria-hidden="true" className="text-brand-300" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ------------------------------------------------------ artwork */}
          <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-[20rem] lg:block">
            {/* Back sheet, offset for depth */}
            <div className="absolute inset-x-6 top-4 h-full rotate-[5deg] rounded-2xl bg-white/10" />

            {/* Front sheet */}
            <div className="relative rotate-[-3deg] rounded-2xl bg-white p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-20 rounded-full bg-black/80" />
                <div className="grid h-7 w-7 place-items-center rounded-md bg-brand">
                  <span className="text-[11px] font-bold text-white">Rx</span>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <div className="h-2 w-full rounded-full bg-black/10" />
                <div className="h-2 w-4/5 rounded-full bg-black/10" />
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="h-1.5 w-full rounded-full bg-black/[0.07]" />
                <div className="h-1.5 w-11/12 rounded-full bg-black/[0.07]" />
                <div className="h-1.5 w-3/5 rounded-full bg-black/[0.07]" />
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-black/5 pt-4">
                <div className="h-1.5 w-16 rounded-full bg-black/10" />
                <div className="h-6 w-14 rounded-full border border-black/10" />
              </div>
            </div>

            {/* Upload chip */}
            <div className="absolute -bottom-5 start-2 grid h-16 w-16 place-items-center rounded-2xl bg-brand shadow-[0_16px_40px_-12px_rgba(196,48,28,0.9)]">
              <Upload size={26} strokeWidth={2.2} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

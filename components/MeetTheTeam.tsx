import Image from 'next/image';
import { Check } from 'lucide-react';

import { SECTION_ART } from '@/lib/data';

const TICKER = 'GET EXPERT PHARMACY ADVICE - ';

const BULLETS = [
  'رعاية قريبة منك وسهلة الوصول',
  'خبرة موثوقة تعتمد عليها كل يوم',
];

/**
 * "Meet Our Team" — a portrait beside the clinic copy, with the live site's
 * vertical letter ticker running down the edge. The ticker is pure decoration,
 * so it is hidden from assistive tech and frozen under reduced motion.
 */
export default function MeetTheTeam() {
  // Doubled so the -50% translate loops seamlessly.
  const letters = [...(TICKER + TICKER)];

  return (
    <section aria-labelledby="meet-the-team" className="mx-auto max-w-[1440px] px-4 py-12">
      <div className="grid items-center gap-8 lg:grid-cols-[3rem_minmax(0,26rem)_minmax(0,1fr)]">
        {/* Vertical letter ticker */}
        <div
          aria-hidden="true"
          className="relative hidden h-[26rem] overflow-hidden lg:block"
        >
          <div className="marquee-y flex flex-col items-center text-[13px] font-semibold uppercase leading-[1.35] tracking-[0.2em] text-ink-mute">
            {letters.map((ch, i) => (
              <span key={i}>{ch === ' ' ? ' ' : ch}</span>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] border border-line bg-surface-soft">
          <Image
            src={SECTION_ART.team}
            alt="فريق الصيادلة"
            fill
            sizes="(max-width: 1024px) 100vw, 26rem"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            فريقنا
          </p>
          <h2
            id="meet-the-team"
            className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl"
          >
            العقول الطبية وراء صحتك
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-mute sm:text-base">
            في صيدلية ديمو، فريق من الصيادلة المتخصصين بيشتغل كل يوم على إزاي يحسّن
            صحتك اليومية، وإيه المشاكل الصحية اللي نقدر نساعدك فيها.
          </p>

          <ul className="mt-6 space-y-3">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-ink sm:text-base">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

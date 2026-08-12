import Image from 'next/image';
import Link from 'next/link';

import { SECTION_ART } from '@/lib/data';

const CARDS = [
  {
    title: 'العناية بالأم',
    href: '/collections/mom-care',
    image: SECTION_ART.momCare,
    ribbon: null as string | null,
  },
  {
    title: 'العناية بالطفل',
    href: '/collections/offer-7',
    image: SECTION_ART.babyCare,
    ribbon: 'وفّر ١١٪',
  },
];

/** "Mom & Baby" — the two-card editorial block from the live homepage. */
export default function MomAndBaby() {
  return (
    <section aria-labelledby="mom-and-baby" className="bg-[#F5E2E2] py-12">
      <div className="mx-auto max-w-[1440px] px-4">
        <h2
          id="mom-and-baby"
          className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
        >
          الأم والطفل
        </h2>
        <p className="mt-2 max-w-xl text-sm text-ink-mute">
          أساسيات آمنة ولطيفة، مختارة عشان تدعم صحة الأم ونمو الطفل.
        </p>

        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {CARDS.map((card) => (
            <li key={card.href}>
              <Link href={card.href} className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-line bg-white">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                  {card.ribbon && (
                    <span className="absolute start-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                      {card.ribbon}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-ink">{card.title}</h3>
                  <span className="text-sm font-medium text-ink-mute underline-offset-4 transition-colors duration-200 group-hover:text-brand group-hover:underline">
                    تسوّق الآن
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

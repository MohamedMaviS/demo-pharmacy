import Link from 'next/link';

import { HAIR_ESSENTIALS } from '@/lib/data';

/** "Hair Care Essentials" — the pill-link row from the live homepage. */
export default function HairEssentials() {
  return (
    <section aria-labelledby="hair-essentials" className="bg-[#E0EFE4] py-10">
      <div className="mx-auto max-w-[1440px] px-4">
        <h2
          id="hair-essentials"
          className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
        >
          أساسيات العناية بالشعر
        </h2>

        <ul className="mt-5 flex flex-wrap gap-3">
          {HAIR_ESSENTIALS.map((item) => (
            <li key={item.handle}>
              <Link
                href={item.href}
                className="flex min-h-[44px] items-center rounded-full border border-ink/15 bg-white px-6 text-sm font-medium text-ink transition-colors duration-200 hover:border-black hover:bg-black hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { MenuGroup } from '@/lib/data';

/**
 * Full-width mega panel listing one menu group's children in responsive
 * columns. Rendered by Header inside the nav row; keyboard handling (Escape,
 * focus hand-off) lives in Header.
 */
export default function MegaMenu({
  group,
  onNavigate,
}: {
  group: MenuGroup;
  onNavigate: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      id="mega-panel"
      role="region"
      aria-label={`قائمة ${group.label}`}
      className="absolute inset-x-0 top-full z-40 border-b border-line bg-white shadow-cardHover"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-7">
        <ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {group.children.map((child) => (
            <li key={child.handle}>
              <Link
                href={child.href}
                onClick={onNavigate}
                className="block cursor-pointer rounded-md px-2 py-2 text-sm text-ink transition-colors duration-150 hover:bg-surface-soft hover:text-brand"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={group.href}
          onClick={onNavigate}
          className="mt-4 inline-block cursor-pointer px-2 text-sm font-semibold text-ink underline-offset-4 transition-colors duration-150 hover:text-brand hover:underline"
        >
          عرض الكل في {group.label}
        </Link>
      </div>
    </motion.div>
  );
}

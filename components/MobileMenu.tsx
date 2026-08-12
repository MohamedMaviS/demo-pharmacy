'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, FileText, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { MENU_TREE, SITE } from '@/lib/data';

type Props = {
  open: boolean;
  onClose: () => void;
};

const SERVICE_LINKS = [
  { label: 'الأسئلة الشائعة', href: '/faq' },
  { label: 'فروعنا', href: '/pages/branchs' },
  { label: 'وظائف', href: '/pages/careers' },
];

export default function MobileMenu({ open, onClose }: Props) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.25 }}
            className="fixed right-0 top-0 z-50 flex h-full w-[85%] max-w-sm flex-col bg-white"
            role="dialog"
            aria-modal="true"
            aria-label="القائمة"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-base font-semibold text-ink">القائمة</h2>
              <button
                onClick={onClose}
                aria-label="إغلاق القائمة"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-surface-soft"
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="قائمة التنقل" className="flex-1 overflow-y-auto p-2">
              <ul>
                {MENU_TREE.map((group) => {
                  const expanded = openGroup === group.handle;
                  return (
                    <li key={group.handle} className="border-b border-line/60 last:border-0">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={`mobile-group-${group.handle}`}
                        onClick={() => setOpenGroup(expanded ? null : group.handle)}
                        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-ink transition-colors duration-200 hover:bg-surface-soft"
                      >
                        {group.label}
                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          className={`shrink-0 text-ink-mute transition-transform duration-200 ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {expanded && (
                        <ul
                          id={`mobile-group-${group.handle}`}
                          className="pb-2 pe-2 ps-4"
                        >
                          <li>
                            <Link
                              href={group.href}
                              onClick={onClose}
                              className="block min-h-[44px] cursor-pointer rounded-lg px-3 py-2.5 text-sm font-semibold text-brand transition-colors duration-200 hover:bg-surface-soft"
                            >
                              كل {group.label}
                            </Link>
                          </li>
                          {group.children.map((child) => (
                            <li key={child.handle}>
                              <Link
                                href={child.href}
                                onClick={onClose}
                                className="block min-h-[44px] cursor-pointer rounded-lg px-3 py-2.5 text-sm text-ink transition-colors duration-200 hover:bg-surface-soft hover:text-brand"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="my-2 h-px bg-line" />
              <div className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-ink-mute">
                خدماتنا
              </div>
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="block min-h-[44px] cursor-pointer rounded-lg px-3 py-3 text-base font-medium text-ink transition-colors duration-200 hover:bg-surface-soft hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="space-y-2 border-t border-line p-4">
              <Link
                href="/prescription"
                onClick={onClose}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-black py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand"
              >
                <FileText size={16} aria-hidden="true" />
                ارفع روشتتك
              </Link>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-line py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-black"
              >
                <MessageCircle size={18} aria-hidden="true" />
                تواصل واتساب
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

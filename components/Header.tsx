'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FileText, Menu, Search, ShoppingBag, User } from 'lucide-react';

import { MENU_TREE, PRODUCTS, SITE } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import MobileMenu from './MobileMenu';
import MegaMenu from './MegaMenu';
import Logo from './Logo';

export default function Header() {
  const router = useRouter();
  const { count, openCart } = useCart();
  const [openMenu, setOpenMenu] = useState(false);
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [activeHandle, setActiveHandle] = useState<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const results = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.title.includes(query.trim()) ||
          p.brand.toLowerCase().includes(query.trim().toLowerCase()),
      ).slice(0, 6)
    : [];

  const activeGroup = MENU_TREE.find((g) => g.handle === activeHandle) ?? null;

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setShowResults(false);
    router.push(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search');
  };

  /** Open a group from the keyboard and move focus into the panel. */
  const openFromKeyboard = (handle: string) => {
    setActiveHandle(handle);
    requestAnimationFrame(() => {
      document.querySelector<HTMLAnchorElement>('#mega-panel a')?.focus();
    });
  };

  const closeMenu = (returnFocus = false) => {
    const handle = activeHandle;
    setActiveHandle(null);
    if (returnFocus && handle) triggerRefs.current[handle]?.focus();
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        {/* Row 1 — main bar */}
        <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-3 md:gap-5">
          <button
            type="button"
            aria-label="فتح القائمة"
            aria-expanded={openMenu}
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-surface-soft lg:hidden"
            onClick={() => setOpenMenu(true)}
          >
            <Menu size={24} aria-hidden="true" />
          </button>

          <Link
            href="/"
            className="shrink-0 cursor-pointer"
            aria-label={`${SITE.nameAr}، الصفحة الرئيسية`}
          >
            <Logo />
          </Link>

          {/* Search — wide pill on #EDEDED */}
          <div className="relative hidden flex-1 md:block">
            <form
              onSubmit={submitSearch}
              role="search"
              className="flex items-center gap-2 rounded-full bg-surface-soft py-1.5 pe-1.5 ps-4 transition-shadow duration-200 focus-within:shadow-focus"
            >
              <label htmlFor="header-search" className="sr-only">
                ابحث في المتجر
              </label>
              <input
                id="header-search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowResults(true);
                }}
                onFocus={() => setShowResults(true)}
                onBlur={() => setTimeout(() => setShowResults(false), 150)}
                placeholder="عن إيه بتدوّر؟"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-mute"
              />
              <button
                type="submit"
                aria-label="بحث"
                className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-black text-white transition-colors duration-200 hover:bg-brand"
              >
                <Search size={17} aria-hidden="true" />
              </button>
            </form>

            {showResults && results.length > 0 && (
              <div
                role="listbox"
                aria-label="نتائج البحث"
                className="absolute inset-x-0 top-full z-50 mt-2 max-h-80 overflow-auto rounded-xl border border-line bg-white p-2 shadow-cardHover"
              >
                {results.map((p) => (
                  <Link
                    key={p.handle}
                    href={`/products/${p.handle}`}
                    role="option"
                    aria-selected="false"
                    className="flex cursor-pointer items-center gap-3 rounded-lg p-2 transition-colors duration-150 hover:bg-surface-soft"
                    onClick={() => setShowResults(false)}
                  >
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md border border-line bg-white">
                      <Image src={p.image} alt={p.title} fill sizes="40px" className="object-contain p-1" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm text-ink">{p.title}</div>
                      <div className="text-xs uppercase text-ink-mute">{p.brand}</div>
                    </div>
                    <div className="text-sm font-medium text-ink">{formatPrice(p.price)}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="ms-auto flex shrink-0 items-center gap-1 md:gap-3">
            <Link
              href="/prescription"
              className="hidden min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-medium text-ink transition-colors duration-200 hover:bg-surface-soft md:flex"
            >
              <FileText size={20} aria-hidden="true" />
              ارفع روشتتك
            </Link>

            <Link
              href="/account"
              aria-label="تسجيل الدخول أو إنشاء حساب جديد"
              className="hidden min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-3 text-ink transition-colors duration-200 hover:bg-surface-soft md:flex"
            >
              <User size={20} aria-hidden="true" />
              <span className="hidden text-[11px] leading-tight lg:block">
                تسجيل الدخول
                <span className="block text-ink-mute">حساب جديد</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`فتح السلة، ${count} عنصر`}
              className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-surface-soft"
            >
              <ShoppingBag size={22} aria-hidden="true" />
              {count > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -left-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white ring-2 ring-white"
                >
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="px-4 pb-3 md:hidden">
          <form
            onSubmit={submitSearch}
            role="search"
            className="flex items-center gap-2 rounded-full bg-surface-soft py-1.5 pe-1.5 ps-4 focus-within:shadow-focus"
          >
            <label htmlFor="mobile-search" className="sr-only">
              ابحث في المتجر
            </label>
            <input
              id="mobile-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="عن إيه بتدوّر؟"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-mute"
            />
            <button
              type="submit"
              aria-label="بحث"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-black text-white transition-colors duration-200 hover:bg-brand"
            >
              <Search size={17} aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Row 2 — nav: all 9 mega-menu groups + فروعنا */}
        <nav
          aria-label="القائمة الرئيسية"
          className="relative hidden border-t border-line lg:block"
          onMouseLeave={() => setActiveHandle(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setActiveHandle(null);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && activeHandle) {
              e.stopPropagation();
              closeMenu(true);
            }
          }}
        >
          <div className="mx-auto flex max-w-[1440px] items-center px-4">
            <ul className="flex flex-1 items-center">
              {MENU_TREE.map((group) => (
                <li key={group.handle}>
                  <Link
                    ref={(el) => {
                      triggerRefs.current[group.handle] = el;
                    }}
                    href={group.href}
                    aria-expanded={activeHandle === group.handle}
                    aria-controls="mega-panel"
                    onMouseEnter={() => setActiveHandle(group.handle)}
                    onFocus={() => setActiveHandle(group.handle)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        openFromKeyboard(group.handle);
                      }
                    }}
                    className={`block cursor-pointer whitespace-nowrap px-3 py-3 text-sm font-medium transition-colors duration-150 hover:text-brand ${
                      activeHandle === group.handle ? 'text-brand' : 'text-ink'
                    }`}
                  >
                    {group.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/pages/branchs"
              onMouseEnter={() => setActiveHandle(null)}
              onFocus={() => setActiveHandle(null)}
              className="shrink-0 cursor-pointer whitespace-nowrap px-3 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:text-brand"
            >
              فروعنا
            </Link>
          </div>

          <AnimatePresence>
            {activeGroup && (
              <MegaMenu group={activeGroup} onNavigate={() => setActiveHandle(null)} />
            )}
          </AnimatePresence>
        </nav>
      </header>

      <MobileMenu open={openMenu} onClose={() => setOpenMenu(false)} />
    </>
  );
}

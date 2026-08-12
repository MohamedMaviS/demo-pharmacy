import type { Metadata } from 'next';
import Link from 'next/link';
import { HeartPulse, MapPin, ShieldCheck, Truck } from 'lucide-react';

import { SITE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'من نحن | صيدلية ديمو',
  description: 'نبذة عن صيدلية ديمو — متجر إلكتروني للأدوية ومستحضرات العناية. نسخة ديمو للعرض فقط.',
};

const PILLARS = [
  {
    Icon: HeartPulse,
    title: 'رعاية قريبة منك',
    body: 'فريق صيادلة متاح يجاوب على أسئلتك ويراجع طلبك قبل ما يخرج من الصيدلية.',
  },
  {
    Icon: ShieldCheck,
    title: 'منتجات أصلية',
    body: 'كل صنف بنوفّره جاي من موزّع معتمد، بتاريخ صلاحية واضح وتخزين مطابق للمواصفات.',
  },
  {
    Icon: Truck,
    title: 'توصيل سريع',
    body: 'شبكة توصيل تغطي المحافظات الكبرى، مع تتبّع لحالة الطلب خطوة بخطوة.',
  },
  {
    Icon: MapPin,
    title: 'فروع على الأرض',
    body: 'مش أونلاين بس — فروعنا مفتوحة لو حابب تستلم بنفسك أو تستشير الصيدلي وجهًا لوجه.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">من نحن</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-mute sm:text-base">
        صيدلية ديمو متجر إلكتروني بيجمع الأدوية ومستحضرات التجميل والعناية ومستلزمات
        الأم والطفل في مكان واحد، مع فريق صيادلة بيراجع كل طلب. الموقع ده نسخة عرض
        (ديمو) اتبنت لأغراض التصميم — مفيش طلبات حقيقية بتتنفّذ من خلاله.
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {PILLARS.map(({ Icon, title, body }) => (
          <li key={title} className="rounded-[10px] border border-line bg-surface p-5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand">
              <Icon size={19} aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-base font-semibold text-ink">{title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-mute">{body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 rounded-[10px] border border-line bg-surface-soft p-6">
        <h2 className="text-base font-semibold text-ink">تحب تتواصل؟</h2>
        <p className="mt-1.5 text-sm text-ink-mute">
          {SITE.address} · {SITE.phone}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/pages/branchs"
            className="flex min-h-[44px] items-center rounded-full bg-black px-6 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90"
          >
            شوف فروعنا
          </Link>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center rounded-full border border-line bg-white px-6 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink"
          >
            كلّمنا على واتساب
          </a>
        </div>
      </div>
    </div>
  );
}

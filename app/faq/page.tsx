import type { Metadata } from 'next';
import { HelpCircle, Truck, CreditCard, FileText, RotateCcw, MessageCircle } from 'lucide-react';

import { SITE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة | صيدلية ديمو',
  description: 'إجابات عن أكثر الأسئلة شيوعًا حول الطلب والشحن والدفع والاسترجاع في صيدلية ديمو.',
};

const GROUPS = [
  {
    Icon: Truck,
    title: 'الطلب والشحن',
    items: [
      { q: 'كام مدة التوصيل؟', a: 'من ١ إلى ٣ أيام عمل لكل المحافظات، والقاهرة الكبرى غالبًا في نفس اليوم أو اليوم التالي.' },
      { q: 'كام تكلفة الشحن؟', a: '٥٠ جنيه ثابتة، ومجاني تمامًا للطلبات فوق ٥٠٠ جنيه.' },
      { q: 'إزاي أتابع طلبي؟', a: 'كلّمنا على واتساب أو اتصل بينا وهنطمنّك على حالة طلبك خطوة بخطوة لحد ما يوصلك.' },
      { q: 'بتوصّلوا لكل المحافظات؟', a: 'نعم، التوصيل متاح لجميع محافظات مصر.' },
    ],
  },
  {
    Icon: CreditCard,
    title: 'الدفع',
    items: [
      { q: 'إيه طرق الدفع المتاحة؟', a: 'كاش عند الاستلام، بطاقات (فيزا / ماستركارد / ميزة)، والمحافظ الإلكترونية مثل فودافون كاش وانستاباي.' },
      { q: 'في كوبونات خصم؟', a: 'نعم، تابع إشعارات الموقع والنشرة البريدية. جرّب كود DEMO10 على أول طلب.' },
      { q: 'الدفع أونلاين آمن؟', a: 'كل المعاملات مشفّرة بالكامل ولا نخزّن بيانات بطاقتك.' },
    ],
  },
  {
    Icon: FileText,
    title: 'الروشتة والصيدلي',
    items: [
      { q: 'إزاي أطلب أدوية بروشتة؟', a: 'ارفع صورة الروشتة من صفحة "ارفع روشتتك" وصيدلي معتمد هيراجعها ويتواصل معك خلال ساعة بالتوفّر والأسعار.' },
      { q: 'ممكن أستشير صيدلي؟', a: 'نعم، ابعت سؤالك على واتساب ويردّ عليك صيدلي معتمد في أقرب وقت.' },
      { q: 'المنتجات أصلية؟', a: 'كل منتجاتنا أصلية ١٠٠٪ من موزّعين معتمدين وبضمان الجودة.' },
    ],
  },
  {
    Icon: RotateCcw,
    title: 'الاسترجاع والاستبدال',
    items: [
      { q: 'أقدر أرجّع منتج؟', a: 'نعم خلال ١٤ يوم من الاستلام بشرط أن يكون بحالته الأصلية. الأدوية ومنتجات التبريد مستثناة لأسباب صحية.' },
      { q: 'المنتج وصل تالف، أعمل إيه؟', a: 'صوّره وتواصل معنا خلال ٤٨ ساعة وهنستبدله أو نردّ المبلغ فورًا.' },
      { q: 'امتى يرجع المبلغ؟', a: 'خلال ٣ إلى ٧ أيام عمل بنفس طريقة الدفع.' },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="relative overflow-hidden rounded-[10px] bg-black p-6 text-white sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-16 left-1/4 h-48 w-48 rounded-full bg-black/10 blur-3xl" />
        </div>
        <div className="relative z-10 flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[10px] bg-white/15 ring-1 ring-white/30 backdrop-blur-sm">
            <HelpCircle size={28} aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-semibold sm:text-3xl">الأسئلة الشائعة</h1>
            <p className="mt-1 text-sm text-white/85">كل اللي محتاج تعرفه عن الطلب والشحن والدفع والاسترجاع.</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {GROUPS.map((g) => (
          <section key={g.title} aria-label={g.title} className="rounded-[10px] border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand ">
                <g.Icon size={19} aria-hidden="true" />
              </span>
              <h2 className="font-display text-lg font-bold text-ink">{g.title}</h2>
            </div>
            <dl className="space-y-4">
              {g.items.map((it) => (
                <div key={it.q}>
                  <dt className="text-sm font-bold text-ink">{it.q}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-mute">{it.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-line bg-brand-50 p-6">
        <div>
          <h3 className="font-display text-base font-bold text-ink">لسه عندك سؤال؟</h3>
          <p className="text-sm text-ink-mute">فريقنا متاح يرد عليك في أي وقت.</p>
        </div>
        <div className="flex gap-2">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-bold text-ink-soft transition-colors hover:border-brand hover:text-brand">
            <MessageCircle size={15} aria-hidden="true" /> واتساب
          </a>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'الشروط والأحكام | صيدلية ديمو',
  description: 'شروط وأحكام استخدام متجر صيدلية ديمو. نسخة ديمو للعرض فقط.',
};

const SECTIONS = [
  {
    title: 'طبيعة الموقع',
    body: 'صيدلية ديمو نسخة عرض (Demo) اتبنت لأغراض التصميم والعرض فقط. مفيش طلبات حقيقية بتتنفّذ، ومفيش مبالغ بتتحصّل، وكل البيانات المعروضة لأغراض توضيحية.',
  },
  {
    title: 'استخدام المتجر',
    body: 'باستخدامك للموقع بتوافق على إنك تقدّم بيانات صحيحة عند إتمام أي طلب تجريبي، وإنك متستخدمش الموقع في أي غرض مخالف للقانون.',
  },
  {
    title: 'الأدوية والوصفات الطبية',
    body: 'الأدوية اللي بتتطلب روشتة مش بتتصرف من غير وصفة من طبيب مرخّص. المعلومات المعروضة عن أي منتج مش بديل عن استشارة طبية.',
  },
  {
    title: 'الأسعار والتوافر',
    body: 'الأسعار وحالة التوافر قابلة للتغيير من غير إخطار مسبق. لو اتغيّر سعر صنف بعد تأكيد الطلب، بنتواصل معاك قبل أي تنفيذ.',
  },
  {
    title: 'الملكية الفكرية',
    body: 'تصميم الموقع وأكواده ملك للمطوّر. صور وأسماء المنتجات والعلامات التجارية ملك لأصحابها، ومعروضة هنا لأغراض العرض فقط.',
  },
  {
    title: 'تعديل الشروط',
    body: 'يحق لنا تعديل هذه الشروط في أي وقت، والنسخة المنشورة على الموقع هي النسخة السارية.',
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        الشروط والأحكام
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-ink-mute">
        آخر تحديث: أغسطس ٢٠٢٦ · نسخة ديمو للعرض فقط.
      </p>

      <div className="mt-8 space-y-5">
        {SECTIONS.map((s, i) => (
          <section key={s.title} className="rounded-[10px] border border-line bg-surface p-5 sm:p-6">
            <h2 className="text-base font-semibold text-ink">
              <span className="me-2 text-ink-mute">{i + 1}.</span>
              {s.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-mute">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

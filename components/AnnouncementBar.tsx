'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const MESSAGES = [
  'شحن مجاني لجميع الطلبات فوق ٥٠٠ جنيه',
  'منتجات أصلية ١٠٠٪ مع ضمان الجودة',
  'توصيل سريع خلال ١ إلى ٣ أيام لكل المحافظات',
  'خصومات تصل إلى ٥٠٪ على منتجات مختارة',
  'ادفع كاش عند الاستلام أو أونلاين بأمان',
  'دعم العملاء متاح ٢٤ ساعة طوال الأسبوع',
  'نسخة ديمو للعرض فقط — كل البيانات والأسعار وهمية',
];

const ROTATE_MS = 3500;

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="bg-black text-white"
      role="region"
      aria-label="إعلانات وعروض"
    >
      <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-center px-4">
        <div className="relative h-full w-full max-w-xl overflow-hidden text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="truncate text-xs">{MESSAGES[index]}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

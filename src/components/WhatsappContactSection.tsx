import { MessageCircle, Phone } from 'lucide-react';
import { SIDOX_BRAND, buildWhatsappUrl } from '../config/sidoxConfig';

export function WhatsappContactSection() {
  const whatsappUrl = buildWhatsappUrl(
    'السلام عليكم سيدوكس سبونسر، أحتاج استشارة حول الباقات والخدمات المتوفرة.'
  );

  return (
    <>
      <section id="contact" className="border-b border-white/10 bg-[#08080A] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#D4AF37]/35 bg-[#121216] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#D4AF37]">تواصل مباشر وسريع</p>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                هل لديك استفسار قبل الطلب؟ تواصل معنا على واتساب
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B5AD] sm:text-base">
                فريقنا متواجد للرد على أسئلتك حول ميزانية الإعلانات، نماذج المونتاج السابقة، أو
                اختيار الباقة الأنسب لنشاطك التجاري.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#FACC15] px-7 py-3 text-base font-bold text-[#08080A] transition-colors duration-150 hover:bg-[#FDE047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>محادثة فورية عبر واتساب</span>
              </a>

              <a
                href={`tel:${SIDOX_BRAND.displayPhone.replace(/\s+/g, '')}`}
                dir="ltr"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-[#1A1A20] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37] hover:text-[#FACC15]"
              >
                <Phone className="h-4 w-4 text-[#FACC15]" />
                <span className="tabular-nums">{SIDOX_BRAND.displayPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* زر واتساب عائم مدمج لا يتجاوز الحد المسموح على الجوال */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="fixed bottom-4 left-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37] bg-[#FACC15] text-[#08080A] shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] sm:bottom-6 sm:left-6"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}

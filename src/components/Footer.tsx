import { Download } from 'lucide-react';
import { SIDOX_BRAND, buildWhatsappUrl } from '../config/sidoxConfig';
import { SidoxLogoMark } from './Header';

interface FooterProps {
  onOpenExportModal: () => void;
}

export function Footer({ onOpenExportModal }: FooterProps) {
  const whatsappUrl = buildWhatsappUrl(
    'السلام عليكم سيدوكس سبونسر، أرغب في التواصل معكم.'
  );

  return (
    <footer className="bg-[#08080A] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 text-lg font-extrabold text-white">
              <SidoxLogoMark className="h-8 w-8" />
              <span>{SIDOX_BRAND.name}</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#B8B5AD]">
              {SIDOX_BRAND.tagline}. نساعد العلامات التجارية والمتاجر الإلكترونية على الوصول لجمهورها
              باحترافية في جميع الولايات.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">روابط سريعة</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#B8B5AD]">
              <li>
                <a href="#services" className="transition-colors hover:text-[#FACC15]">
                  الخدمات
                </a>
              </li>
              <li>
                <a href="#pricing" className="transition-colors hover:text-[#FACC15]">
                  الباقات والأسعار
                </a>
              </li>
              <li>
                <a href="#order" className="transition-colors hover:text-[#FACC15]">
                  نموذج الطلب
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FACC15]">
                  تواصل معنا
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">التواصل والنشر المجاني</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#B8B5AD]">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FACC15]"
                >
                  تواصل مباشر عبر واتساب
                </a>
              </li>
              <li>
                <span className="tabular-nums" dir="ltr">
                  {SIDOX_BRAND.displayPhone}
                </span>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={onOpenExportModal}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#121216] px-3.5 py-2 text-xs font-semibold text-[#FACC15] transition-colors hover:border-[#FACC15] hover:bg-[#1A1A20]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>تصدير الموقع للنشر المجاني</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-[#8E8B82] sm:flex-row sm:items-center">
          <p>© 2026 {SIDOX_BRAND.name}. جميع الحقوق محفوظة.</p>
          <p>متاح لجميع الولايات · بدون أي اشتراكات أو رسوم خفية</p>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SIDOX_BRAND } from '../config/sidoxConfig';

export function SidoxLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1.5" y="1.5" width="37" height="37" rx="9" fill="#121216" stroke="#D4AF37" strokeWidth="1.5" />
      <path
        d="M26.5 13.5C24.8 11.9 22.3 11 19.6 11C15.4 11 12.5 13.2 12.5 16.4C12.5 19.7 15.6 20.9 19.8 21.8C23.5 22.6 25.2 23.6 25.2 25.6C25.2 27.6 23.1 29 19.8 29C16.8 29 14.3 27.9 12.5 26"
        stroke="#FACC15"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M26 10L29.5 10L29.5 13.5" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const NAV_LINKS = [
  { href: '#services', label: 'الخدمات' },
  { href: '#pricing', label: 'الباقات والأسعار' },
  { href: '#order', label: 'تقديم طلب' },
  { href: '#contact', label: 'تواصل معنا' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08080A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* المنطقة 1: شعار واسم العلامة في سطر واحد */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-extrabold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
        >
          <SidoxLogoMark className="h-8 w-8 shrink-0" />
          <span>{SIDOX_BRAND.name}</span>
        </a>

        {/* المنطقة 2: روابط التنقل الرئيسية */}
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#D1CEC7] transition-colors duration-150 hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* المنطقة 3: زر الإجراء الرئيسي الواحد */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#order"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#FACC15] px-4 py-2 text-sm font-bold text-[#08080A] transition-colors duration-150 hover:bg-[#FDE047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] sm:inline-flex"
          >
            اطلب خدمتك
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#121216] text-white transition-colors hover:border-[#D4AF37]/50 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* قائمة الجوال */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0D0D10] px-4 py-4 md:hidden">
          <nav aria-label="قائمة الجوال" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-[#E5E3DD] transition-colors hover:bg-white/5 hover:text-[#FACC15]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#order"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-[#FACC15] px-4 py-2.5 text-sm font-bold text-[#08080A] transition-colors hover:bg-[#FDE047]"
            >
              اطلب خدمتك الآن
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

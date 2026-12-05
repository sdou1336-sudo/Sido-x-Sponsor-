import { useState } from 'react';
import { ArrowDownLeft, MessageCircle } from 'lucide-react';
import { SIDOX_BRAND, buildWhatsappUrl } from '../config/sidoxConfig';
import { SidoxLogoMark } from './Header';

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const directWhatsappUrl = buildWhatsappUrl(
    'السلام عليكم فريق سيدوكس سبونسر، أرغب في الاستفسار عن خدماتكم.'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#08080A] py-12 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.12),_transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* النص الترحيبي وزر الخدمات */}
        <div className="order-2 flex flex-col items-start text-right lg:order-1 lg:col-span-7">
          <div className="mb-4 flex items-center gap-2.5 text-sm font-medium text-[#D4AF37]">
            <SidoxLogoMark className="h-6 w-6 shrink-0" />
            <span>سيدوكس سبونسر</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-[#C7C3B8]">حلول التسويق والمونتاج في 58 ولاية</span>
          </div>

          <h1
            className="text-balance text-3xl leading-[1.2] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            style={{ textWrap: 'balance' }}
          >
            أهلاً بك في{' '}
            <span className="text-[#FACC15]">سيدوكس سبونسر</span>
            <br className="hidden sm:inline" /> شريكك لنمو علامتك ومبيعاتك
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C7C3B8] sm:text-lg">
            نقدم لك خدمات إعلانات فيسبوك وإنستغرام الممولة بدقة عالية، مونتاج فيديو إعلاني احترافي،
            وباقات تنمية المتابعين لرفع ثقة عملائك ومضاعفة طلبات متجرك بأسعار واضحة وشفافة.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#FACC15] px-7 py-3 text-base font-bold text-[#08080A] transition-colors duration-150 hover:bg-[#FDE047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>استكشف الخدمات والباقات</span>
              <ArrowDownLeft className="h-5 w-5" />
            </a>

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D4AF37]/40 bg-[#121216] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:border-[#FACC15] hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <MessageCircle className="h-5 w-5 text-[#FACC15]" />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-sm text-[#B8B5AD]">
            <span>إعلانات فيسبوك وإنستغرام</span>
            <span aria-hidden="true" className="text-[#D4AF37]/60">
              ·
            </span>
            <span>مونتاج فيديو ريلز</span>
            <span aria-hidden="true" className="text-[#D4AF37]/60">
              ·
            </span>
            <span>تنمية الحسابات والمتابعين</span>
          </div>
        </div>

        {/* صورة الشخصية الرسمية في البطل بدون تعديل أو اقتصاص */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#08080A] p-3 sm:p-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(250,204,21,0.12),_transparent_70%)]"
            />
            {!imgError ? (
              <img
                src={SIDOX_BRAND.mascotImage}
                alt={SIDOX_BRAND.mascotAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="relative z-10 mx-auto aspect-square w-full rounded-xl object-contain"
              />
            ) : (
              <div className="relative z-10 flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-xl bg-[#121216] p-6 text-center">
                <SidoxLogoMark className="h-16 w-16" />
                <p className="text-lg font-bold text-white">{SIDOX_BRAND.name}</p>
                <p className="text-sm text-[#B8B5AD]">الشخصية الرسمية للعلامة</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

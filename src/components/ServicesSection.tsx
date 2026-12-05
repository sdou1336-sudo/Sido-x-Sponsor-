import { useState } from 'react';
import { Check } from 'lucide-react';
import { IMPACT_STATS, SIDOX_SERVICES, ServiceId } from '../config/sidoxConfig';

interface ServicesSectionProps {
  onSelectServiceForPricing: (serviceId: ServiceId) => void;
}

export function ServicesSection({ onSelectServiceForPricing }: ServicesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="border-b border-white/10 bg-[#0D0D10] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#D4AF37]">خدماتنا الأساسية</p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
              حلول متكاملة لنمو حضورك ومبيعاتك
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8B5AD] sm:text-base">
            نجمع بين قوة الاستهداف الإعلاني، احترافية المونتاج، وبناء الثقة الرقمية لنمنح مشروعك
            نتائج ملموسة في كل ولاية.
          </p>
        </div>

        {/* شبكة الخدمات غير المتماثلة */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SIDOX_SERVICES.map((service) => {
            const minPrice = Math.min(...service.packages.map((p) => p.price));
            const hasFailed = failedImages[service.id];

            return (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition-colors duration-150 hover:border-[#D4AF37]/45"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181D]">
                  {!hasFailed ? (
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [service.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#18181D] p-6 text-center">
                      <span className="text-2xl font-extrabold text-[#FACC15]">
                        {service.indexLabel}
                      </span>
                      <span className="mt-2 text-sm font-semibold text-white">{service.title}</span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#FACC15]">
                    <span className="tabular-nums">{service.indexLabel}</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span className="text-[#D4AF37]">{service.subtitle}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-white">{service.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#B8B5AD]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#E5E3DD]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <div className="text-sm text-[#B8B5AD]">
                      تبدأ من{' '}
                      <span className="tabular-nums font-bold text-white">
                        {minPrice.toLocaleString('en-US')} دج
                      </span>
                    </div>

                    <a
                      href="#pricing"
                      onClick={() => onSelectServiceForPricing(service.id)}
                      className="inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-[#D4AF37]/40 bg-[#1A1A20] px-4 py-2 text-sm font-semibold text-[#FACC15] transition-colors duration-150 hover:bg-[#FACC15] hover:text-[#08080A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                    >
                      عرض الباقات
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* مؤشرات الأثر والنتائج الملاصقة للخدمات */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#121216] md:grid-cols-3 md:divide-x md:divide-x-reverse md:divide-y-0">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="p-6 sm:p-7">
              <div className="tabular-nums text-3xl font-extrabold text-[#FACC15] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-base font-bold text-white">{stat.label}</div>
              <p className="mt-1 text-sm text-[#B8B5AD]">{stat.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

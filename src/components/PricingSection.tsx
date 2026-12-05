import { Check } from 'lucide-react';
import { SIDOX_SERVICES, ServiceId, formatPrice } from '../config/sidoxConfig';

interface PricingSectionProps {
  activeFilter: ServiceId | 'all';
  onFilterChange: (filter: ServiceId | 'all') => void;
  selectedServiceId: ServiceId;
  selectedPackageId: string;
  onSelectPackage: (serviceId: ServiceId, packageId: string) => void;
}

export function PricingSection({
  activeFilter,
  onFilterChange,
  selectedServiceId,
  selectedPackageId,
  onSelectPackage,
}: PricingSectionProps) {
  const visibleServices =
    activeFilter === 'all'
      ? SIDOX_SERVICES
      : SIDOX_SERVICES.filter((service) => service.id === activeFilter);

  return (
    <section id="pricing" className="border-b border-white/10 bg-[#08080A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold text-[#D4AF37]">باقات واضحة وشفافة</p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
              الأسعار والباقات لكل خدمة
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B8B5AD] sm:text-base">
              اختر الباقة المناسبة لهدفك ليتم تحديدها تلقائياً في نموذج الطلب بالأسفل.
            </p>
          </div>

          {/* أزرار التصفية التفاعلية */}
          <div
            role="tablist"
            aria-label="تصفية الباقات حسب الخدمة"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#121216] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => onFilterChange('all')}
              className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                activeFilter === 'all'
                  ? 'bg-[#FACC15] text-[#08080A]'
                  : 'text-[#C7C3B8] hover:text-white'
              }`}
            >
              جميع الخدمات
            </button>
            {SIDOX_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === service.id}
                onClick={() => onFilterChange(service.id)}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                  activeFilter === service.id
                    ? 'bg-[#FACC15] text-[#08080A]'
                    : 'text-[#C7C3B8] hover:text-white'
                }`}
              >
                {service.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* باقات كل خدمة */}
        <div className="space-y-14">
          {visibleServices.map((service) => (
            <div key={service.id} className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  <span className="tabular-nums text-[#FACC15]">{service.indexLabel}</span>{' '}
                  {service.title}
                </h3>
                <span className="text-sm text-[#B8B5AD]">{service.subtitle}</span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {service.packages.map((pkg) => {
                  const isCurrentlySelected =
                    selectedServiceId === service.id && selectedPackageId === pkg.id;

                  return (
                    <div
                      key={pkg.id}
                      className={`flex flex-col rounded-2xl border p-6 transition-colors duration-150 ${
                        isCurrentlySelected
                          ? 'border-[#FACC15] bg-[#161510]'
                          : pkg.recommended
                            ? 'border-[#D4AF37]/55 bg-[#121216]'
                            : 'border-white/10 bg-[#121216]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span className="text-[#B8B5AD]">{pkg.durationOrUnit}</span>
                        {pkg.recommended && (
                          <span className="text-[#FACC15]">الأكثر طلباً</span>
                        )}
                      </div>

                      <h4 className="mt-2 text-xl font-extrabold text-white">{pkg.name}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#B8B5AD]">
                        {pkg.description}
                      </p>

                      <div className="my-6 border-y border-white/10 py-4">
                        <span className="tabular-nums text-3xl font-extrabold text-[#FACC15]">
                          {formatPrice(pkg.price, pkg.currency)}
                        </span>
                      </div>

                      <ul className="mb-8 flex-1 space-y-3 text-sm text-[#E5E3DD]">
                        {pkg.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <a
                        href="#order"
                        onClick={() => onSelectPackage(service.id, pkg.id)}
                        className={`inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                          pkg.recommended || isCurrentlySelected
                            ? 'bg-[#FACC15] text-[#08080A] hover:bg-[#FDE047]'
                            : 'border border-[#D4AF37]/40 bg-[#1A1A20] text-white hover:border-[#FACC15] hover:text-[#FACC15]'
                        }`}
                      >
                        {isCurrentlySelected ? 'تم اختيار هذه الباقة' : 'اختر هذه الباقة'}
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

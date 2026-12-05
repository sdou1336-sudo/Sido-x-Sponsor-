import { FormEvent, useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import {
  ALGERIAN_WILAYAS,
  SIDOX_BRAND,
  SIDOX_SERVICES,
  ServiceId,
  buildWhatsappUrl,
  formatPrice,
} from '../config/sidoxConfig';

interface OrderFormSectionProps {
  selectedServiceId: ServiceId;
  selectedPackageId: string;
  onServiceChange: (serviceId: ServiceId) => void;
  onPackageChange: (packageId: string) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  wilaya?: string;
}

interface SubmittedOrder {
  orderRef: string;
  fullName: string;
  phone: string;
  wilaya: string;
  serviceTitle: string;
  packageName: string;
  priceText: string;
  notes: string;
}

export function OrderFormSection({
  selectedServiceId,
  selectedPackageId,
  onServiceChange,
  onPackageChange,
}: OrderFormSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilaya, setWilaya] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  const activeService =
    SIDOX_SERVICES.find((service) => service.id === selectedServiceId) ?? SIDOX_SERVICES[0];
  const activePackage =
    activeService.packages.find((pkg) => pkg.id === selectedPackageId) ?? activeService.packages[0];

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s\-()]/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'يرجى إدخال الاسم الكامل بشكل صحيح.';
    }

    if (!/^(\+?\d{9,15}|0\d{8,10})$/.test(cleanedPhone)) {
      nextErrors.phone = 'يرجى إدخال رقم هاتف صحيح (مثال: 0550123456).';
    }

    if (!wilaya) {
      nextErrors.wilaya = 'يرجى اختيار الولاية من القائمة.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const orderRef = `رقم-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedOrder({
      orderRef,
      fullName: fullName.trim(),
      phone: phone.trim(),
      wilaya,
      serviceTitle: activeService.title,
      packageName: activePackage.name,
      priceText: formatPrice(activePackage.price, activePackage.currency),
      notes: notes.trim(),
    });
    setCopied(false);
  };

  const buildOrderMessage = (order: SubmittedOrder): string => {
    const lines = [
      `طلب جديد - ${SIDOX_BRAND.name}`,
      `رقم المرجع: ${order.orderRef}`,
      `الاسم: ${order.fullName}`,
      `الهاتف: ${order.phone}`,
      `الولاية: ${order.wilaya}`,
      `الخدمة: ${order.serviceTitle}`,
      `الباقة: ${order.packageName} (${order.priceText})`,
    ];
    if (order.notes) {
      lines.push(`ملاحظات: ${order.notes}`);
    }
    return lines.join('\n');
  };

  const handleCopyOrder = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage(submittedOrder));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="order" className="border-b border-white/10 bg-[#0D0D10] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold text-[#D4AF37]">اطلب خدمتك الآن</p>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
            نموذج طلب الخدمة السريع
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B8B5AD] sm:text-base">
            املأ بياناتك واختر الخدمة والباقة المطلوبة، ثم أرسل الطلب مباشرة عبر واتساب لتأكيد
            التنفيذ فوراً.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* نموذج الطلب */}
          <div className="rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-8 lg:col-span-7">
            {submittedOrder ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3 rounded-xl border border-[#D4AF37]/45 bg-[#191811] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FACC15] text-[#08080A]">
                    <Check className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-white">
                      تم تجهيز طلبك بنجاح ({submittedOrder.orderRef})
                    </h3>
                    <p className="mt-1 text-sm text-[#D1CEC7]">
                      اضغط على زر الإرسال عبر واتساب لإيصال الطلب مباشرة لفريق {SIDOX_BRAND.name}.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0D0D10] text-sm">
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#B8B5AD]">الاسم الكامل</dt>
                    <dd className="font-semibold text-white">{submittedOrder.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#B8B5AD]">رقم الهاتف</dt>
                    <dd className="tabular-nums font-semibold text-white" dir="ltr">
                      {submittedOrder.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#B8B5AD]">الولاية</dt>
                    <dd className="font-semibold text-white">{submittedOrder.wilaya}</dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#B8B5AD]">الخدمة</dt>
                    <dd className="font-semibold text-white">{submittedOrder.serviceTitle}</dd>
                  </div>
                  <div className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-[#B8B5AD]">الباقة والسعر</dt>
                    <dd className="tabular-nums font-bold text-[#FACC15]">
                      {submittedOrder.packageName} · {submittedOrder.priceText}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsappUrl(buildOrderMessage(submittedOrder))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#FACC15] px-5 py-3 text-sm font-bold text-[#08080A] transition-colors hover:bg-[#FDE047]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>إرسال الطلب عبر واتساب</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-[#1A1A20] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]"
                  >
                    <Copy className="h-4 w-4 text-[#FACC15]" />
                    <span>{copied ? 'تم نسخ تفاصيل الطلب' : 'نسخ تفاصيل الطلب'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedOrder(null)}
                  className="text-sm font-medium text-[#D4AF37] underline underline-offset-4 hover:text-[#FACC15]"
                >
                  تعديل البيانات أو إرسال طلب آخر
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-fullname"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      الاسم الكامل <span className="text-[#FACC15]">*</span>
                    </label>
                    <input
                      id="order-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="مثال: محمد أمين بن علي"
                      className="min-h-11 w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7A776E] focus:border-[#FACC15] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-amber-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="order-phone"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      رقم الهاتف <span className="text-[#FACC15]">*</span>
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="0550 12 34 56"
                      className="min-h-11 w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-right text-sm text-white placeholder:text-[#7A776E] focus:border-[#FACC15] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-amber-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-wilaya"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    الولاية <span className="text-[#FACC15]">*</span>
                  </label>
                  <select
                    id="order-wilaya"
                    value={wilaya}
                    onChange={(e) => {
                      setWilaya(e.target.value);
                      if (errors.wilaya) setErrors((prev) => ({ ...prev, wilaya: undefined }));
                    }}
                    className="min-h-11 w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white focus:border-[#FACC15] focus:outline-none"
                  >
                    <option value="">اختر الولاية...</option>
                    {ALGERIAN_WILAYAS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                  {errors.wilaya && (
                    <p className="mt-1.5 text-xs font-medium text-amber-400">{errors.wilaya}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-service"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      الخدمة المطلوبة
                    </label>
                    <select
                      id="order-service"
                      value={activeService.id}
                      onChange={(e) => onServiceChange(e.target.value as ServiceId)}
                      className="min-h-11 w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white focus:border-[#FACC15] focus:outline-none"
                    >
                      {SIDOX_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="order-package"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      الباقة المختارة
                    </label>
                    <select
                      id="order-package"
                      value={activePackage.id}
                      onChange={(e) => onPackageChange(e.target.value)}
                      className="min-h-11 w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white focus:border-[#FACC15] focus:outline-none"
                    >
                      {activeService.packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} ({formatPrice(pkg.price, pkg.currency)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    رابط الصفحة أو ملاحظات إضافية (اختياري)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="أضف رابط صفحتك على فيسبوك أو إنستغرام أو أي تفاصيل عن مشروعك..."
                    className="w-full rounded-lg border border-white/15 bg-[#08080A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#7A776E] focus:border-[#FACC15] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#FACC15] px-6 py-3 text-base font-bold text-[#08080A] transition-colors duration-150 hover:bg-[#FDE047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                >
                  <Send className="h-4 w-4" />
                  <span>تأكيد الطلب والمتابعة</span>
                </button>
              </form>
            )}
          </div>

          {/* ملخص الباقة المختارة */}
          <aside className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/30 bg-[#121216] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#D4AF37]">ملخص الاختيار الحالي</p>
              <h3 className="mt-2 text-2xl font-extrabold text-white">{activePackage.name}</h3>
              <p className="mt-1 text-sm text-[#B8B5AD]">{activeService.title}</p>

              <div className="my-6 border-y border-white/10 py-5">
                <div className="text-xs text-[#B8B5AD]">السعر المعتمد للباقة</div>
                <div className="tabular-nums mt-1 text-4xl font-extrabold text-[#FACC15]">
                  {formatPrice(activePackage.price, activePackage.currency)}
                </div>
                <div className="mt-1 text-xs text-[#C7C3B8]">{activePackage.durationOrUnit}</div>
              </div>

              <ul className="space-y-3 text-sm text-[#E5E3DD]">
                {activePackage.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#B8B5AD]">
              بعد تأكيد الطلب، يتواصل معك فريق سيدوكس سبونسر عبر الهاتف أو واتساب لتحديد تفاصيل
              الحملة أو المونتاج وبدء التنفيذ مباشرة.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

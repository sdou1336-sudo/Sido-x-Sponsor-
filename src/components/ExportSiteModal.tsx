import { ChangeEvent, useState } from 'react';
import { Download, Image as ImageIcon, X } from 'lucide-react';
import { SIDOX_BRAND } from '../config/sidoxConfig';
import { generateStandaloneHtml } from '../utils/staticHtmlExporter';

interface ExportSiteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportSiteModal({ isOpen, onClose }: ExportSiteModalProps) {
  const [customMascotUrl, setCustomMascotUrl] = useState<string | undefined>(undefined);
  const [customFileName, setCustomFileName] = useState<string>('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomMascotUrl(reader.result);
        setCustomFileName(file.name);
        setExportDone(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadHtml = async () => {
    setIsExporting(true);
    setExportDone(false);
    try {
      const htmlContent = await generateStandaloneHtml(customMascotUrl);
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'index.html';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      setExportDone(true);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#D4AF37]/40 bg-[#121216] p-6 text-right shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 id="export-modal-title" className="text-xl font-extrabold text-white">
              تصدير الموقع للنشر المجاني
            </h2>
            <p className="mt-1 text-xs text-[#B8B5AD]">
              ملف واحد مستقل يعمل بدون خوادم أو اشتراكات مدفوعة
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة التصدير"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1A1A20] text-[#C7C3B8] transition-colors hover:border-[#FACC15] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm text-[#D1CEC7]">
          <p className="leading-relaxed">
            يمكنك تحميل نسخة جاهزة بصيغة ملف واحد شامل للتصميم والأكواد والأسعار، ثم رفعه مجاناً
            على أي استضافة ثابتة.
          </p>

          <div className="rounded-xl border border-white/10 bg-[#0D0D10] p-4">
            <label
              htmlFor="custom-mascot-input"
              className="flex cursor-pointer items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#1A1A20] text-[#FACC15]">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-white">
                    تضمين صورة الشخصية الخاصة بك (اختياري)
                  </div>
                  <div className="text-xs text-[#B8B5AD]">
                    {customFileName
                      ? `تم اختيار الملف: ${customFileName}`
                      : `الحالية: ${SIDOX_BRAND.mascotAlt}`}
                  </div>
                </div>
              </div>
              <span className="shrink-0 rounded-md border border-[#D4AF37]/40 px-3 py-1.5 text-xs font-semibold text-[#FACC15]">
                اختر صورة
              </span>
            </label>
            <input
              id="custom-mascot-input"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
          </div>

          <div className="space-y-2 rounded-xl border border-white/10 bg-[#0D0D10] p-4 text-xs leading-relaxed text-[#B8B5AD]">
            <div className="font-bold text-white">خطوات النشر المجاني بعد التحميل:</div>
            <p>1. افتح منصة استضافة مجانية مثل صفحات غيت هب أو نتليفاي دروب أو كلاودفلير.</p>
            <p>2. اسحب ملف الصفحة المحمّل وأفلته لنشر موقعك فوراً برابط مجاني.</p>
            <p>3. لتعديل أي سعر لاحقاً، افتح الملف بأي محرر نصوص وعدّل الأسعار داخل قسم البيانات.</p>
          </div>

          {exportDone && (
            <div className="rounded-lg border border-[#D4AF37]/50 bg-[#191811] px-4 py-3 text-xs font-semibold text-[#FACC15]">
              تم تحميل ملف الموقع الجاهز بنجاح. يمكنك رفعه الآن مجاناً.
            </div>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={isExporting}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#FACC15] px-5 py-2.5 text-sm font-bold text-[#08080A] transition-colors hover:bg-[#FDE047] disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>{isExporting ? 'جاري تجهيز الملف...' : 'تحميل ملف الموقع الجاهز'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 bg-[#1A1A20] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

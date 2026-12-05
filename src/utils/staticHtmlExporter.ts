import { ALGERIAN_WILAYAS, SIDOX_BRAND, SIDOX_SERVICES } from '../config/sidoxConfig';

export async function imageUrlToDataUrl(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('تعذر تحويل الصورة'));
        }
      };
      reader.onerror = () => reject(new Error('تعذر قراءة الصورة'));
      reader.readAsDataURL(blob);
    });
  } catch {
    return url;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function generateStandaloneHtml(customMascotDataUrl?: string): Promise<string> {
  const mascotSrc = customMascotDataUrl || (await imageUrlToDataUrl(SIDOX_BRAND.mascotImage));
  const serviceImages = await Promise.all(
    SIDOX_SERVICES.map(async (service) => ({
      id: service.id,
      dataUrl: await imageUrlToDataUrl(service.image),
    }))
  );

  const exportServices = SIDOX_SERVICES.map((service) => {
    const found = serviceImages.find((item) => item.id === service.id);
    return {
      ...service,
      image: found?.dataUrl || service.image,
    };
  });

  const editableConfigJson = JSON.stringify(
    {
      brandName: SIDOX_BRAND.name,
      whatsappNumber: SIDOX_BRAND.whatsappNumber,
      displayPhone: SIDOX_BRAND.displayPhone,
      services: exportServices.map((s) => ({
        id: s.id,
        indexLabel: s.indexLabel,
        title: s.title,
        shortTitle: s.shortTitle,
        subtitle: s.subtitle,
        description: s.description,
        deliverables: s.deliverables,
        packages: s.packages,
      })),
      wilayas: ALGERIAN_WILAYAS,
    },
    null,
    2
  ).replace(/<\//g, '<\\/');

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(SIDOX_BRAND.name)} | خدمات الإعلانات والمونتاج وتنمية الحسابات</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #08080a;
      --surface: #121216;
      --surface-2: #1a1a20;
      --gold: #d4af37;
      --yellow: #facc15;
      --text: #ffffff;
      --muted: #b8b5ad;
      --border: rgba(255, 255, 255, 0.12);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; direction: rtl; }
    body {
      font-family: "IBM Plex Sans Arabic", system-ui, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.65;
    }
    h1, h2, h3, h4 { font-family: "Cairo", "IBM Plex Sans Arabic", sans-serif; }
    a { color: inherit; text-decoration: none; }
    .container { max-width: 1140px; margin: 0 auto; padding: 0 20px; }
    header {
      position: sticky; top: 0; z-index: 40;
      background: rgba(8, 8, 10, 0.92); backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
    }
    .nav-wrap {
      display: flex; align-items: center; justify-content: space-between;
      gap: 24px; height: 64px;
    }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 1.125rem; white-space: nowrap; }
    .nav-links { display: flex; gap: 24px; font-size: 0.9rem; color: #d1cec7; }
    .nav-links a:hover { color: var(--yellow); }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 11px 22px; border-radius: 8px; font-weight: 700; font-size: 0.95rem;
      cursor: pointer; border: none; transition: 150ms ease; white-space: nowrap;
    }
    .btn-primary { background: var(--yellow); color: #08080a; }
    .btn-primary:hover { background: #fde047; }
    .btn-outline { background: var(--surface); color: #fff; border: 1px solid rgba(212, 175, 55, 0.45); }
    .btn-outline:hover { border-color: var(--yellow); color: var(--yellow); }
    section { padding: 64px 0; border-bottom: 1px solid var(--border); }
    .hero-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 40px; align-items: center; }
    .hero-title { font-size: clamp(2rem, 4vw, 3.25rem); font-weight: 800; line-height: 1.25; margin: 14px 0 18px; }
    .hero-title span { color: var(--yellow); }
    .hero-mascot {
      border: 1px solid rgba(212, 175, 55, 0.3); border-radius: 16px;
      background: var(--bg); padding: 14px; max-width: 440px; margin: 0 auto;
    }
    .hero-mascot img { width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; border-radius: 12px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 24px; display: flex; flex-direction: column; }
    .card.highlight { border-color: rgba(212, 175, 55, 0.65); }
    .card img.service-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 10px; margin-bottom: 16px; }
    .price { font-size: 1.9rem; font-weight: 800; color: var(--yellow); margin: 16px 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px 0; font-variant-numeric: tabular-nums; }
    ul.features { list-style: none; display: grid; gap: 10px; margin-bottom: 22px; color: #e5e3dd; font-size: 0.92rem; }
    ul.features li::before { content: "✓ "; color: var(--yellow); font-weight: 800; }
    .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px; }
    .tab-btn { padding: 9px 16px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); color: var(--muted); font-weight: 600; cursor: pointer; }
    .tab-btn.active { background: var(--yellow); color: #08080a; border-color: var(--yellow); }
    .form-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 28px; }
    label { display: block; font-size: 0.88rem; font-weight: 600; margin-bottom: 6px; }
    input, select, textarea {
      width: 100%; padding: 11px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.16);
      background: var(--bg); color: #fff; font-family: inherit; font-size: 0.95rem;
    }
    input:focus, select:focus, textarea:focus { outline: none; border-color: var(--yellow); }
    .field { margin-bottom: 16px; }
    .error-msg { color: #fbbf24; font-size: 0.82rem; margin-top: 4px; }
    footer { padding: 40px 0; color: var(--muted); font-size: 0.9rem; }
    .wa-float {
      position: fixed; bottom: 18px; left: 18px; width: 48px; height: 48px; border-radius: 999px;
      background: var(--yellow); color: #08080a; display: flex; align-items: center; justify-content: center;
      font-weight: 800; border: 1px solid var(--gold); z-index: 50;
    }
    @media (max-width: 900px) {
      .hero-grid, .grid-3, .form-grid { grid-template-columns: 1fr; }
      .nav-links { display: none; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container nav-wrap">
      <a href="#top" class="brand">${escapeHtml(SIDOX_BRAND.name)}</a>
      <nav class="nav-links">
        <a href="#services">الخدمات</a>
        <a href="#pricing">الباقات والأسعار</a>
        <a href="#order">تقديم طلب</a>
        <a href="#contact">تواصل معنا</a>
      </nav>
      <a href="#order" class="btn btn-primary">اطلب خدمتك</a>
    </div>
  </header>

  <section id="top">
    <div class="container hero-grid">
      <div>
        <div style="color: var(--gold); font-weight: 600; font-size: 0.95rem;">${escapeHtml(SIDOX_BRAND.name)} · خدمات التسويق والمونتاج في 58 ولاية</div>
        <h1 class="hero-title">أهلاً بك في <span>${escapeHtml(SIDOX_BRAND.name)}</span> شريكك لنمو علامتك ومبيعاتك</h1>
        <p style="color: var(--muted); font-size: 1.05rem; margin-bottom: 24px;">إعلانات ممولة مستهدفة على فيسبوك وإنستغرام، مونتاج فيديو احترافي، وباقات تنمية المتابعين لرفع مبيعاتك بأسعار واضحة.</p>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="#services" class="btn btn-primary">استكشف الخدمات والباقات</a>
          <a id="hero-wa" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-outline">تواصل عبر واتساب</a>
        </div>
      </div>
      <div class="hero-mascot">
        <img src="${mascotSrc}" alt="${escapeHtml(SIDOX_BRAND.mascotAlt)}" />
      </div>
    </div>
  </section>

  <section id="services" style="background:#0d0d10;">
    <div class="container">
      <p style="color:var(--gold); font-weight:600;">خدماتنا الأساسية</p>
      <h2 style="font-size:2rem; margin: 6px 0 28px;">حلول متكاملة لنمو حضورك ومبيعاتك</h2>
      <div id="services-grid" class="grid-3"></div>
    </div>
  </section>

  <section id="pricing">
    <div class="container">
      <p style="color:var(--gold); font-weight:600;">باقات واضحة وشفافة</p>
      <h2 style="font-size:2rem; margin: 6px 0 20px;">الأسعار والباقات لكل خدمة</h2>
      <div id="pricing-tabs" class="tabs"></div>
      <div id="pricing-container" style="display:grid; gap:40px;"></div>
    </div>
  </section>

  <section id="order" style="background:#0d0d10;">
    <div class="container">
      <p style="color:var(--gold); font-weight:600;">اطلب خدمتك الآن</p>
      <h2 style="font-size:2rem; margin: 6px 0 24px;">نموذج طلب الخدمة السريع</h2>
      <div class="form-grid">
        <form id="order-form" class="card" novalidate>
          <div class="field">
            <label for="f-name">الاسم الكامل *</label>
            <input id="f-name" type="text" placeholder="مثال: محمد أمين" />
            <div id="err-name" class="error-msg"></div>
          </div>
          <div class="field">
            <label for="f-phone">رقم الهاتف *</label>
            <input id="f-phone" type="tel" dir="ltr" style="text-align:right" placeholder="0550 12 34 56" />
            <div id="err-phone" class="error-msg"></div>
          </div>
          <div class="field">
            <label for="f-wilaya">الولاية *</label>
            <select id="f-wilaya"></select>
            <div id="err-wilaya" class="error-msg"></div>
          </div>
          <div class="field">
            <label for="f-service">الخدمة المطلوبة</label>
            <select id="f-service"></select>
          </div>
          <div class="field">
            <label for="f-package">الباقة المختارة</label>
            <select id="f-package"></select>
          </div>
          <div class="field">
            <label for="f-notes">ملاحظات إضافية (اختياري)</label>
            <textarea id="f-notes" rows="3" placeholder="رابط صفحتك أو تفاصيل مشروعك..."></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">تأكيد وإرسال عبر واتساب</button>
          <div id="order-result" style="margin-top:16px;"></div>
        </form>
        <aside id="order-summary" class="card highlight"></aside>
      </div>
    </div>
  </section>

  <section id="contact">
    <div class="container">
      <div class="card highlight" style="display:flex; flex-direction:row; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:20px;">
        <div>
          <h2 style="font-size:1.6rem;">تواصل مباشر مع ${escapeHtml(SIDOX_BRAND.name)}</h2>
          <p style="color:var(--muted); margin-top:6px;">استشارة سريعة حول الإعلانات والمونتاج وباقات المتابعين عبر واتساب.</p>
        </div>
        <a id="contact-wa" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary">محادثة عبر واتساب</a>
      </div>
    </div>
  </section>

  <footer>
    <div class="container" style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:16px;">
      <div>© 2026 ${escapeHtml(SIDOX_BRAND.name)}. جميع الحقوق محفوظة.</div>
      <div dir="ltr">${escapeHtml(SIDOX_BRAND.displayPhone)}</div>
    </div>
  </footer>

  <a id="float-wa" href="#" target="_blank" rel="noopener noreferrer" class="wa-float" aria-label="تواصل عبر واتساب">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
  </a>

  <script>
    // =========================================================================
    // عدّل الأسعار أو رقم الواتساب من هنا مباشرة ثم احفظ الملف وأعد رفعه مجاناً
    // =========================================================================
    const SIDOX_DATA = ${editableConfigJson};
    const SERVICE_IMAGES = ${JSON.stringify(
      Object.fromEntries(exportServices.map((s) => [s.id, s.image]))
    )};

    let activeFilter = "all";
    let selectedServiceId = SIDOX_DATA.services[0].id;
    let selectedPackageId = SIDOX_DATA.services[0].packages[0].id;

    function waUrl(msg) {
      return "https://wa.me/" + SIDOX_DATA.whatsappNumber + "?text=" + encodeURIComponent(msg);
    }

    function fmtPrice(p, cur) {
      return Number(p).toLocaleString("en-US") + " " + (cur || "دج");
    }

    document.getElementById("hero-wa").href = waUrl("السلام عليكم فريق سيدوكس سبونسر، أود الاستفسار عن خدماتكم.");
    document.getElementById("contact-wa").href = waUrl("السلام عليكم فريق سيدوكس سبونسر، أحتاج استشارة حول الباقات.");
    document.getElementById("float-wa").href = waUrl("السلام عليكم فريق سيدوكس سبونسر.");

    const servicesGrid = document.getElementById("services-grid");
    servicesGrid.innerHTML = SIDOX_DATA.services.map(function (s) {
      const minPrice = Math.min.apply(null, s.packages.map(function (p) { return p.price; }));
      return '<article class="card">' +
        '<img class="service-img" src="' + SERVICE_IMAGES[s.id] + '" alt="' + s.title + '" />' +
        '<div style="color:var(--gold); font-size:0.88rem; font-weight:700;">' + s.indexLabel + ' ' + s.subtitle + '</div>' +
        '<h3 style="margin:8px 0 10px;">' + s.title + '</h3>' +
        '<p style="color:var(--muted); font-size:0.92rem; margin-bottom:16px;">' + s.description + '</p>' +
        '<ul class="features">' + s.deliverables.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul>' +
        '<div style="margin-top:auto; display:flex; justify-content:space-between; align-items:center; gap:10px;">' +
          '<span style="font-size:0.9rem; color:var(--muted);">تبدأ من <strong style="color:#fff;">' + fmtPrice(minPrice, "دج") + '</strong></span>' +
          '<a href="#pricing" onclick="setFilter(\\'' + s.id + '\\')" class="btn btn-outline" style="padding:8px 14px; font-size:0.86rem;">عرض الباقات</a>' +
        '</div>' +
      '</article>';
    }).join("");

    function setFilter(id) {
      activeFilter = id;
      renderPricing();
    }

    function selectPackage(serviceId, packageId) {
      selectedServiceId = serviceId;
      selectedPackageId = packageId;
      document.getElementById("f-service").value = serviceId;
      populatePackages();
      document.getElementById("f-package").value = packageId;
      renderSummary();
      renderPricing();
    }

    function renderPricing() {
      const tabsEl = document.getElementById("pricing-tabs");
      const tabs = [{ id: "all", label: "جميع الخدمات" }].concat(
        SIDOX_DATA.services.map(function (s) { return { id: s.id, label: s.shortTitle }; })
      );
      tabsEl.innerHTML = tabs.map(function (t) {
        return '<button type="button" class="tab-btn ' + (activeFilter === t.id ? 'active' : '') + '" onclick="setFilter(\\'' + t.id + '\\')">' + t.label + '</button>';
      }).join("");

      const list = activeFilter === "all"
        ? SIDOX_DATA.services
        : SIDOX_DATA.services.filter(function (s) { return s.id === activeFilter; });

      document.getElementById("pricing-container").innerHTML = list.map(function (s) {
        return '<div>' +
          '<h3 style="margin-bottom:16px; border-bottom:1px solid var(--border); padding-bottom:10px;">' +
            '<span style="color:var(--yellow);">' + s.indexLabel + '</span> ' + s.title +
          '</h3>' +
          '<div class="grid-3">' +
            s.packages.map(function (p) {
              const chosen = selectedServiceId === s.id && selectedPackageId === p.id;
              return '<div class="card ' + (p.recommended || chosen ? 'highlight' : '') + '">' +
                '<div style="display:flex; justify-content:space-between; font-size:0.82rem; color:var(--muted);">' +
                  '<span>' + p.durationOrUnit + '</span>' +
                  (p.recommended ? '<span style="color:var(--yellow); font-weight:700;">الأكثر طلباً</span>' : '') +
                '</div>' +
                '<h4 style="margin-top:8px; font-size:1.2rem;">' + p.name + '</h4>' +
                '<p style="color:var(--muted); font-size:0.9rem; margin-top:6px;">' + p.description + '</p>' +
                '<div class="price">' + fmtPrice(p.price, p.currency) + '</div>' +
                '<ul class="features">' + p.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
                '<a href="#order" onclick="selectPackage(\\'' + s.id + '\\',\\'' + p.id + '\\')" class="btn ' + (p.recommended || chosen ? 'btn-primary' : 'btn-outline') + '" style="margin-top:auto;">' +
                  (chosen ? 'تم اختيار هذه الباقة' : 'اختر هذه الباقة') +
                '</a>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
      }).join("");
    }

    const wilayaSelect = document.getElementById("f-wilaya");
    wilayaSelect.innerHTML = '<option value="">اختر الولاية...</option>' +
      SIDOX_DATA.wilayas.map(function (w) { return '<option value="' + w + '">' + w + '</option>'; }).join("");

    const serviceSelect = document.getElementById("f-service");
    serviceSelect.innerHTML = SIDOX_DATA.services.map(function (s) {
      return '<option value="' + s.id + '">' + s.title + '</option>';
    }).join("");

    function populatePackages() {
      const s = SIDOX_DATA.services.find(function (item) { return item.id === selectedServiceId; }) || SIDOX_DATA.services[0];
      const pkgSelect = document.getElementById("f-package");
      pkgSelect.innerHTML = s.packages.map(function (p) {
        return '<option value="' + p.id + '">' + p.name + ' (' + fmtPrice(p.price, p.currency) + ')</option>';
      }).join("");
      if (!s.packages.some(function (p) { return p.id === selectedPackageId; })) {
        selectedPackageId = s.packages[0].id;
      }
      pkgSelect.value = selectedPackageId;
    }

    function renderSummary() {
      const s = SIDOX_DATA.services.find(function (item) { return item.id === selectedServiceId; }) || SIDOX_DATA.services[0];
      const p = s.packages.find(function (item) { return item.id === selectedPackageId; }) || s.packages[0];
      document.getElementById("order-summary").innerHTML =
        '<div style="color:var(--gold); font-size:0.85rem; font-weight:600;">ملخص الاختيار الحالي</div>' +
        '<h3 style="margin-top:8px; font-size:1.4rem;">' + p.name + '</h3>' +
        '<div style="color:var(--muted); font-size:0.9rem;">' + s.title + '</div>' +
        '<div class="price">' + fmtPrice(p.price, p.currency) + '</div>' +
        '<ul class="features">' + p.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>';
    }

    serviceSelect.addEventListener("change", function (e) {
      selectedServiceId = e.target.value;
      populatePackages();
      renderSummary();
      renderPricing();
    });

    document.getElementById("f-package").addEventListener("change", function (e) {
      selectedPackageId = e.target.value;
      renderSummary();
      renderPricing();
    });

    document.getElementById("order-form").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("f-name").value.trim();
      const phone = document.getElementById("f-phone").value.trim();
      const wilaya = document.getElementById("f-wilaya").value;
      const notes = document.getElementById("f-notes").value.trim();

      document.getElementById("err-name").textContent = name.length < 2 ? "يرجى إدخال الاسم الكامل." : "";
      document.getElementById("err-phone").textContent = !/^(\\+?\\d{9,15}|0\\d{8,10})$/.test(phone.replace(/[\\s\\-()]/g, "")) ? "يرجى إدخال رقم هاتف صحيح." : "";
      document.getElementById("err-wilaya").textContent = !wilaya ? "يرجى اختيار الولاية." : "";

      if (name.length < 2 || !wilaya || !/^(\\+?\\d{9,15}|0\\d{8,10})$/.test(phone.replace(/[\\s\\-()]/g, ""))) {
        return;
      }

      const s = SIDOX_DATA.services.find(function (item) { return item.id === selectedServiceId; });
      const p = s.packages.find(function (item) { return item.id === selectedPackageId; });
      const msg = [
        "طلب جديد - " + SIDOX_DATA.brandName,
        "الاسم: " + name,
        "الهاتف: " + phone,
        "الولاية: " + wilaya,
        "الخدمة: " + s.title,
        "الباقة: " + p.name + " (" + fmtPrice(p.price, p.currency) + ")",
        notes ? "ملاحظات: " + notes : ""
      ].filter(Boolean).join("\\n");

      document.getElementById("order-result").innerHTML =
        '<div style="padding:14px; border-radius:10px; border:1px solid var(--gold); background:#191811;">' +
          '<div style="font-weight:700; margin-bottom:10px;">تم تجهيز طلبك بنجاح. اضغط لإرساله الآن عبر واتساب:</div>' +
          '<a href="' + waUrl(msg) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%;">إرسال الطلب عبر واتساب</a>' +
        '</div>';
    });

    populatePackages();
    renderSummary();
    renderPricing();
  </script>
</body>
</html>`;
}

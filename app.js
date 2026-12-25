// r13end digital — Hizmet & Paket Menüsü yapılandırması
// Yayına almadan önce yalnızca aşağıdakileri güncellemeniz yeterlidir.
const CONFIG = {
  brand: "r13end digital",
  usdTryRate: 51.6,               // Aralık 2026 güncel kur
  bundleDiscountRate: 0.20,       // 2+ ana hizmette ek %20 indirim
  n8nWebhookUrl: "",              // HTTPS n8n webhook URL'i (ör. https://n8n.alanadiniz.com/webhook/teklif)
};

const GROUPS = [
  {
    id: "web",
    title: "Web & QR",
    meta: "Tek seferlik kurulum · barındırma $0",
    items: [
      {
        id: "card",
        name: "Dijital Kartvizit",
        scope: "Tek sayfa mobil site, iletişim/konum/sosyal butonları, QR çıktısı (PDF/PNG), 1 revizyon.",
        cycle: "once",
        marketTry: 5000,
        priceTry: 3500,
        requirements: [
          "Logo / profil görseli ve temel iletişim bilgileri",
          "Barındırma: $0 / ay (Cloudflare veya GitHub Pages)",
          "İsteğe bağlı özel alan adı (.com): ~$0,93 / ay (~48 TL)",
        ],
      },
      {
        id: "qr-menu",
        name: "QR Menü / Ürün Vitrini",
        scope: "40–60 ürüne kadar mobil hızlı kategori ve fiyat listesi, baskıya hazır QR, 1 revizyon.",
        cycle: "once",
        marketTry: 8500,
        priceTry: 5950,
        requirements: [
          "Ürün/hizmet listesi, fiyatlar ve varsa fotoğraflar",
          "Barındırma: $0 / ay (statik yayın)",
          "Özel alan adı (.com): ~$0,93 / ay (~48 TL)",
        ],
        maintenance: {
          id: "qr-menu-maint",
          label: "Aylık menü & fiyat güncelleme (ayda 2)",
          marketTry: 1000,
          priceTry: 700,
        },
      },
      {
        id: "site",
        name: "Tek Sayfa İşletme Sitesi",
        scope: "Hizmet/ürün vitrini, galeri, harita, WhatsApp yönlendirme, temel SEO/hız, 2 revizyon.",
        cycle: "once",
        marketTry: 15000,
        priceTry: 10500,
        requirements: [
          "İşletme tanıtım metni, görseller ve iletişim/konum bilgisi",
          "Barındırma: $0 / ay (statik yayın)",
          "Özel alan adı (.com): ~$0,93 / ay (~48 TL)",
        ],
        maintenance: {
          id: "site-maint",
          label: "Aylık bakım & küçük güncelleme",
          marketTry: 1500,
          priceTry: 1050,
        },
      },
    ],
  },
  {
    id: "automation",
    title: "Otomasyon & AI (n8n)",
    meta: "VPS ve API limiti müşterinin kendi adına",
    items: [
      {
        id: "n8n",
        name: "n8n Temel Otomasyon",
        scope: "1 net iş akışı: form/mesaj → tablo/CRM kaydı → anlık bildirim veya randevu hatırlatma.",
        cycle: "once",
        marketTry: 15000,
        priceTry: 10500,
        requirements: [
          "Müşteri adına açılmış küçük VPS (ör. Hetzner CX23: ~$6,75 / ay)",
          "Bağlanacak hesaplar (Google Sheets, Telegram, WhatsApp vb.)",
          "Resmi WhatsApp Business API istenirse mesaj başına ücret müşteriye aittir",
        ],
        maintenance: {
          id: "n8n-maint",
          label: "Aylık izleme, hata takibi ve küçük ayar (VPS hariç)",
          marketTry: 3500,
          priceTry: 2450,
        },
      },
      {
        id: "ai",
        name: "AI Asistan Eklentisi (OpenRouter)",
        scope: "Mevcut n8n akışına SSS/fiyat/randevu yanıtlayan AI bot, sistem promptu ve maliyet limiti.",
        cycle: "once",
        marketTry: 10000,
        priceTry: 7000,
        requires: "n8n",
        badge: "n8n ile birlikte önerilir",
        requirements: [
          "Müşteri adına OpenRouter hesabı ve limitli sanal kart",
          "Tahmini API gideri: ~$1–$5 / ay ($10 kredi ≈ 60 bin kısa yanıt)",
          "İşletmeye özel SSS / fiyat / çalışma saati dokümanı",
        ],
      },
    ],
  },
  {
    id: "social",
    title: "Sosyal Medya Yönetimi",
    meta: "Aylık sabit içerik sınırı",
    items: [
      {
        id: "social-remote",
        name: "Sosyal Medya (Çekim Hariç)",
        scope: "Ayda 8 gönderi + 4 Reels (işletmenin çektiği görsellerle), takvim ve Öne Çıkanlar düzeni.",
        cycle: "monthly",
        marketTry: 12000,
        priceTry: 8400,
        exclusiveGroup: "social",
        requirements: [
          "İşletmeden aylık ham fotoğraf/video materyali",
          "Hesap erişimi (Meta Business / içerik paylaşım izni)",
          "İsteğe bağlı reklam bütçesi doğrudan müşterinin kartından ödenir",
        ],
      },
      {
        id: "social-shoot",
        name: "Sosyal Medya (Çekim Dahil)",
        scope: "Ayda 8 gönderi + 4 Reels + ayda 1–2 çekim günü, takvim ve Öne Çıkanlar düzeni.",
        cycle: "monthly",
        marketTry: 18000,
        priceTry: 12600,
        exclusiveGroup: "social",
        requirements: [
          "Ayda 1–2 planlı çekim günü için işletme uygunluğu",
          "Hesap erişimi (Meta Business / içerik paylaşım izni)",
          "İsteğe bağlı reklam bütçesi doğrudan müşterinin kartından ödenir",
        ],
      },
    ],
  },
];

const PRESETS = {
  "site-auto": { items: ["site", "n8n"], maintenance: ["site", "n8n"] },
  "site-auto-ai": { items: ["site", "n8n", "ai"], maintenance: ["site", "n8n"] },
  "site-social": { items: ["site", "social-remote"], maintenance: ["site"] },
  full: { items: ["site", "n8n", "ai", "social-remote"], maintenance: ["site", "n8n"] },
  clear: { items: [], maintenance: [] },
};

const state = {
  currency: "TRY",
  selected: new Set(),
  maintenance: new Set(),
};

const allItems = GROUPS.flatMap((g) => g.items);
const itemById = Object.fromEntries(allItems.map((item) => [item.id, item]));

const catalogEl = document.getElementById("catalog");
const summaryCountEl = document.getElementById("summaryCount");
const summaryListEl = document.getElementById("summaryList");
const discountBannerEl = document.getElementById("discountBanner");
const discountTextEl = document.getElementById("discountText");
const oneTimeTotalEl = document.getElementById("oneTimeTotal");
const monthlyTotalEl = document.getElementById("monthlyTotal");
const savingsRowEl = document.getElementById("savingsRow");
const savingsValueEl = document.getElementById("savingsValue");
const infraEstimateRowEl = document.getElementById("infraEstimateRow");
const infraEstimateValueEl = document.getElementById("infraEstimateValue");
const submitBtn = document.getElementById("submitBtn");
const copyBtn = document.getElementById("copyBtn");
const contactInput = document.getElementById("contactInput");
const businessInput = document.getElementById("businessInput");
const noteInput = document.getElementById("noteInput");
const hpInput = document.getElementById("hpInput");
const kvkkConsent = document.getElementById("kvkkConsent");
const statusMsgEl = document.getElementById("statusMsg");
const mobileBarLabelEl = document.getElementById("mobileBarLabel");
const mobileBarPriceEl = document.getElementById("mobileBarPrice");
const toastEl = document.getElementById("toast");

const THEME_COLORS = {
  grafit: "#0f1419",
  tas: "#f3f1ec",
  kehribar: "#141210",
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function applyTheme(theme) {
  const valid = Object.hasOwn(THEME_COLORS, theme) ? theme : "grafit";
  document.documentElement.dataset.theme = valid;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", THEME_COLORS[valid]);
  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.classList.toggle("is-active", dot.dataset.themeChoice === valid);
  });
  try {
    localStorage.setItem("r13end-theme", valid);
  } catch (_) {
    // Depolama kapalıysa sessizce devam et.
  }
}

const qrDialog = document.getElementById("qrDialog");
const kvkkDialog = document.getElementById("kvkkDialog");
const openKvkkBtn = document.getElementById("openKvkkBtn");
const footerKvkkBtn = document.getElementById("footerKvkkBtn");
const closeKvkkBtn = document.getElementById("closeKvkkBtn");
const qrBox = document.getElementById("qrBox");
const qrUrlText = document.getElementById("qrUrlText");
const openQrBtn = document.getElementById("openQrBtn");
const closeQrBtn = document.getElementById("closeQrBtn");
const downloadQrBtn = document.getElementById("downloadQrBtn");
const copyUrlBtn = document.getElementById("copyUrlBtn");

let lastQrDataUrl = "";
let toastTimer = null;

function formatMoney(tryAmount, cycleSuffix = "") {
  if (state.currency === "USD") {
    const usd = tryAmount / CONFIG.usdTryRate;
    const rounded = usd >= 100 ? Math.round(usd) : Math.round(usd * 2) / 2;
    const formatted = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: Number.isInteger(rounded) ? 0 : 1,
      maximumFractionDigits: 1,
    }).format(rounded);
    return `$${formatted}${cycleSuffix}`;
  }
  const formatted = new Intl.NumberFormat("tr-TR", {
    maximumFractionDigits: 0,
  }).format(Math.round(tryAmount));
  return `${formatted} TL${cycleSuffix}`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

function renderCatalog() {
  catalogEl.innerHTML = "";

  GROUPS.forEach((group) => {
    const section = document.createElement("section");
    section.className = "group";

    const head = document.createElement("div");
    head.className = "group-head";
    head.innerHTML = `
      <h3 class="group-title">${group.title}</h3>
      <span class="group-meta">${group.meta}</span>
    `;
    section.appendChild(head);

    group.items.forEach((item) => {
      const isSelected = state.selected.has(item.id);
      const row = document.createElement("article");
      row.className = `service-row${isSelected ? " is-selected" : ""}`;

      const suffix = item.cycle === "monthly" ? " / ay" : "";
      const mainLabel = document.createElement("label");
      mainLabel.className = "service-main";
      mainLabel.innerHTML = `
        <div class="service-left">
          <input type="checkbox" class="service-check" data-item-id="${item.id}" ${isSelected ? "checked" : ""} />
          <div class="service-info">
            <h4 class="service-name">${item.name}</h4>
            <p class="service-scope">${item.scope}</p>
            ${item.badge ? `<span class="service-badge">${item.badge}</span>` : ""}
          </div>
        </div>
        <div class="service-price">
          <span class="price-current">${escapeHtml(formatMoney(item.priceTry, suffix))}</span>
          <span class="price-cycle">${item.cycle === "monthly" ? "aylık" : "tek seferlik"}</span>
        </div>
      `;
      row.appendChild(mainLabel);

      if (item.requirements && item.requirements.length > 0) {
        const req = document.createElement("details");
        req.className = "req-details";
        req.innerHTML = `
          <summary>Gereklilikler &amp; tahmini ek gider</summary>
          <ul class="req-list">
            ${item.requirements.map((line) => `<li>${line}</li>`).join("")}
          </ul>
        `;
        row.appendChild(req);
      }

      if (item.maintenance && isSelected) {
        const maintChecked = state.maintenance.has(item.id);
        const addon = document.createElement("label");
        addon.className = "addon-row";
        addon.innerHTML = `
          <span class="addon-left">
            <input type="checkbox" class="addon-check" data-maint-for="${item.id}" ${maintChecked ? "checked" : ""} />
            <span>${item.maintenance.label}</span>
          </span>
          <span class="addon-price">+${formatMoney(item.maintenance.priceTry, " / ay")}</span>
        `;
        row.appendChild(addon);
      }

      section.appendChild(row);
    });

    catalogEl.appendChild(section);
  });

  catalogEl.querySelectorAll(".service-check").forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      toggleItem(event.target.dataset.itemId, event.target.checked);
    });
  });

  catalogEl.querySelectorAll(".addon-check").forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      const id = event.target.dataset.maintFor;
      if (event.target.checked) {
        state.maintenance.add(id);
      } else {
        state.maintenance.delete(id);
      }
      renderSummary();
    });
  });
}

function toggleItem(id, checked) {
  const item = itemById[id];
  if (!item) return;

  if (checked) {
    if (item.exclusiveGroup) {
      allItems.forEach((other) => {
        if (other.exclusiveGroup === item.exclusiveGroup && other.id !== id) {
          state.selected.delete(other.id);
        }
      });
    }
    if (item.requires && !state.selected.has(item.requires)) {
      state.selected.add(item.requires);
      showToast(`${itemById[item.requires].name} otomatik eklendi.`);
    }
    state.selected.add(id);
  } else {
    state.selected.delete(id);
    state.maintenance.delete(id);
    allItems.forEach((other) => {
      if (other.requires === id && state.selected.has(other.id)) {
        state.selected.delete(other.id);
      }
    });
  }

  renderCatalog();
  renderSummary();
}

function computeTotals() {
  const selectedItems = allItems.filter((item) => state.selected.has(item.id));
  const mainCount = selectedItems.length;
  const hasBundle = mainCount >= 2;
  const multiplier = hasBundle ? 1 - CONFIG.bundleDiscountRate : 1;

  let rawOnce = 0;
  let rawMonthly = 0;
  const lines = [];

  selectedItems.forEach((item) => {
    if (item.cycle === "monthly") {
      rawMonthly += item.priceTry;
      lines.push({ label: item.name, tryAmount: item.priceTry, cycle: "monthly" });
    } else {
      rawOnce += item.priceTry;
      lines.push({ label: item.name, tryAmount: item.priceTry, cycle: "once" });
    }

    if (item.maintenance && state.maintenance.has(item.id)) {
      rawMonthly += item.maintenance.priceTry;
      lines.push({
        label: `${item.name} — Aylık bakım`,
        tryAmount: item.maintenance.priceTry,
        cycle: "monthly",
      });
    }
  });

  const finalOnce = rawOnce * multiplier;
  const finalMonthly = rawMonthly * multiplier;
  const savedOnce = rawOnce - finalOnce;
  const savedMonthly = rawMonthly - finalMonthly;

  // Tahmini 3. parti aylık gider (USD bazlı)
  let infraMinUsd = 0;
  let infraMaxUsd = 0;
  const hasWeb = ["card", "qr-menu", "site"].some((id) => state.selected.has(id));
  if (hasWeb) {
    infraMinUsd += 0.93;
    infraMaxUsd += 0.93;
  }
  if (state.selected.has("n8n")) {
    infraMinUsd += 6.75;
    infraMaxUsd += 6.75;
  }
  if (state.selected.has("ai")) {
    infraMinUsd += 1;
    infraMaxUsd += 5;
  }

  return {
    mainCount,
    hasBundle,
    lines,
    rawOnce,
    rawMonthly,
    finalOnce,
    finalMonthly,
    savedOnce,
    savedMonthly,
    infraMinUsd,
    infraMaxUsd,
  };
}

function renderSummary() {
  const totals = computeTotals();
  summaryCountEl.textContent = `${totals.mainCount} seçim`;

  if (totals.mainCount === 0) {
    discountBannerEl.hidden = true;
    summaryListEl.innerHTML = `<li class="summary-empty">Listeden bir veya daha fazla hizmet seçin.</li>`;
    oneTimeTotalEl.textContent = formatMoney(0);
    monthlyTotalEl.textContent = formatMoney(0, " / ay");
    infraEstimateRowEl.hidden = true;
    savingsRowEl.hidden = true;
    submitBtn.disabled = true;
    copyBtn.disabled = true;
    mobileBarLabelEl.textContent = "0 hizmet seçili";
    mobileBarPriceEl.textContent = formatMoney(0);
    return;
  }

  discountBannerEl.hidden = false;
  if (totals.hasBundle) {
    discountBannerEl.classList.remove("is-hint");
    discountTextEl.textContent = "Ek %20 paket indirimi uygulandı.";
  } else {
    discountBannerEl.classList.add("is-hint");
    discountTextEl.textContent = "1 ana hizmet daha seçin, ek %20 paket indirimi açılsın.";
  }

  summaryListEl.innerHTML = totals.lines
    .map((line) => {
      const suffix = line.cycle === "monthly" ? " / ay" : "";
      return `
        <li class="summary-item">
          <span class="summary-item-name">${line.label}</span>
          <span class="summary-item-price">${formatMoney(line.tryAmount, suffix)}</span>
        </li>
      `;
    })
    .join("");

  oneTimeTotalEl.textContent = formatMoney(totals.finalOnce);
  monthlyTotalEl.textContent = formatMoney(totals.finalMonthly, " / ay");

  if (totals.infraMaxUsd > 0) {
    const minStr = formatMoney(totals.infraMinUsd * CONFIG.usdTryRate);
    const maxStr = formatMoney(totals.infraMaxUsd * CONFIG.usdTryRate);
    infraEstimateValueEl.textContent =
      totals.infraMinUsd === totals.infraMaxUsd ? `~${minStr} / ay` : `~${minStr}–${maxStr} / ay`;
    infraEstimateRowEl.hidden = false;
  } else {
    infraEstimateRowEl.hidden = true;
  }

  if (totals.hasBundle && (totals.savedOnce > 0 || totals.savedMonthly > 0)) {
    const parts = [];
    if (totals.savedOnce > 0) parts.push(`-${formatMoney(totals.savedOnce)}`);
    if (totals.savedMonthly > 0) parts.push(`-${formatMoney(totals.savedMonthly, "/ay")}`);
    savingsValueEl.textContent = parts.join(" · ");
    savingsRowEl.hidden = false;
  } else {
    savingsRowEl.hidden = true;
  }

  submitBtn.disabled = false;
  copyBtn.disabled = false;

  const mobileParts = [];
  if (totals.finalOnce > 0) mobileParts.push(formatMoney(totals.finalOnce));
  if (totals.finalMonthly > 0) mobileParts.push(formatMoney(totals.finalMonthly, "/ay"));
  mobileBarLabelEl.textContent = totals.hasBundle
    ? `${totals.mainCount} hizmet · %20 paket indirimli`
    : `${totals.mainCount} hizmet seçili`;
  mobileBarPriceEl.textContent = mobileParts.join(" + ");
}

function setStatus(message, kind = "info") {
  statusMsgEl.textContent = message;
  statusMsgEl.className = `status-msg${kind === "success" ? " is-success" : kind === "error" ? " is-error" : ""}`;
  statusMsgEl.hidden = false;
}

function buildQuoteText() {
  const totals = computeTotals();
  const contact = contactInput.value.trim();
  const business = businessInput.value.trim();
  const note = noteInput.value.trim();

  const lines = [
    `${CONFIG.brand} — Teklif Talebi`,
    "",
  ];

  if (contact) lines.push(`İletişim: ${contact}`);
  if (business) lines.push(`İşletme: ${business}`);

  lines.push("Seçimler:");
  totals.lines.forEach((line) => {
    const suffix = line.cycle === "monthly" ? " / ay" : "";
    lines.push(`- ${line.label} (${formatMoney(line.tryAmount, suffix)})`);
  });

  lines.push("");
  if (totals.hasBundle) {
    lines.push("Paket indirimi: %20 uygulandı.");
  }
  lines.push(`Tek seferlik kurulum: ${formatMoney(totals.finalOnce)}`);
  lines.push(`Aylık hizmet: ${formatMoney(totals.finalMonthly, " / ay")}`);

  if (note) {
    lines.push("");
    lines.push(`Not: ${note}`);
  }

  return lines.join("\n");
}

async function handleSubmit() {
  // Honeypot spam kontrolü
  if (hpInput && hpInput.value.trim() !== "") {
    setStatus("Talebiniz alındı. En kısa sürede dönüş yapılacaktır.", "success");
    return;
  }

  const contact = contactInput.value.trim();
  if (contact.length < 3) {
    setStatus("Lütfen dönüş yapabilmemiz için telefon veya Instagram bilginizi yazın.", "error");
    contactInput.focus();
    return;
  }

  if (!kvkkConsent || !kvkkConsent.checked) {
    setStatus("Talebi göndermek için KVKK Aydınlatma Metni onay kutusunu işaretleyin.", "error");
    kvkkConsent?.focus();
    return;
  }

  const quoteText = buildQuoteText();

  if (!CONFIG.n8nWebhookUrl || !CONFIG.n8nWebhookUrl.startsWith("https://")) {
    navigator.clipboard?.writeText(quoteText).catch(() => {});
    setStatus("Webhook henüz tanımlı değil; teklif özeti panoya kopyalandı.", "error");
    showToast("Teklif özeti panoya kopyalandı.");
    return;
  }

  const totals = computeTotals();
  const payload = {
    source: "r13end-digital-qr-menu",
    createdAt: new Date().toISOString(),
    contact,
    business: businessInput.value.trim(),
    note: noteInput.value.trim(),
    currency: state.currency,
    selectedItems: [...state.selected],
    maintenanceItems: [...state.maintenance],
    oneTimeTry: Math.round(totals.finalOnce),
    monthlyTry: Math.round(totals.finalMonthly),
    bundleApplied: totals.hasBundle,
    kvkkAccepted: true,
    kvkkAcceptedAt: new Date().toISOString(),
    message: quoteText,
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Gönderiliyor…";
  statusMsgEl.hidden = true;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(CONFIG.n8nWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    setStatus("Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğim.", "success");
    showToast("Talep başarıyla gönderildi.");
    contactInput.value = "";
    businessInput.value = "";
    noteInput.value = "";
    kvkkConsent.checked = false;
  } catch (_) {
    navigator.clipboard?.writeText(quoteText).catch(() => {});
    setStatus("Bağlantı kurulamadı; teklif özeti panoya kopyalandı, daha sonra tekrar deneyin.", "error");
  } finally {
    clearTimeout(timeout);
    submitBtn.textContent = "Talebi gönder";
    submitBtn.disabled = state.selected.size === 0;
  }
}

function handleCopy() {
  const text = buildQuoteText();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(
      () => showToast("Teklif özeti kopyalandı."),
      () => showToast("Kopyalama başarısız; manuel seçin.")
    );
  }
}

function renderQrCode() {
  const currentUrl = window.location.href;
  qrUrlText.textContent = currentUrl;

  if (typeof window.qrcode !== "function") {
    qrBox.innerHTML = `<p style="color:#0f1419;font-size:12px;text-align:center;">Çevrimdışı görünüm.<br>Bağlantıyı kopyalayıp paylaşabilirsiniz.</p>`;
    lastQrDataUrl = "";
    downloadQrBtn.disabled = true;
    return;
  }

  const qr = window.qrcode(0, "M");
  qr.addData(currentUrl);
  qr.make();
  lastQrDataUrl = qr.createDataURL(8, 12);
  qrBox.innerHTML = `<img src="${lastQrDataUrl}" alt="Menü QR kodu" />`;
  downloadQrBtn.disabled = false;
}

// Event bindings
document.querySelectorAll(".toggle-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.currency = btn.dataset.currency;
    document.querySelectorAll(".toggle-btn").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
    });
    renderCatalog();
    renderSummary();
  });
});

document.querySelectorAll(".preset-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const preset = PRESETS[chip.dataset.preset];
    if (!preset) return;
    state.selected = new Set(preset.items);
    state.maintenance = new Set(preset.maintenance);
    renderCatalog();
    renderSummary();
  });
});

submitBtn.addEventListener("click", handleSubmit);
copyBtn.addEventListener("click", handleCopy);

openQrBtn.addEventListener("click", () => {
  renderQrCode();
  if (typeof qrDialog.showModal === "function") {
    qrDialog.showModal();
  }
});

closeQrBtn.addEventListener("click", () => qrDialog.close());
qrDialog.addEventListener("click", (event) => {
  if (event.target === qrDialog) qrDialog.close();
});

downloadQrBtn.addEventListener("click", () => {
  if (!lastQrDataUrl) return;
  const link = document.createElement("a");
  link.href = lastQrDataUrl;
  link.download = "r13end-digital-qr.png";
  link.click();
});

copyUrlBtn.addEventListener("click", () => {
  navigator.clipboard?.writeText(window.location.href).then(
    () => showToast("Sayfa bağlantısı kopyalandı."),
    () => showToast("Kopyalanamadı.")
  );
});

document.querySelectorAll(".theme-dot").forEach((dot) => {
  dot.addEventListener("click", () => applyTheme(dot.dataset.themeChoice));
});

function openKvkk() {
  if (typeof kvkkDialog.showModal === "function") kvkkDialog.showModal();
}

openKvkkBtn?.addEventListener("click", openKvkk);
footerKvkkBtn?.addEventListener("click", openKvkk);
closeKvkkBtn?.addEventListener("click", () => kvkkDialog.close());
kvkkDialog?.addEventListener("click", (event) => {
  if (event.target === kvkkDialog) kvkkDialog.close();
});

// İlk tema & çizim
try {
  applyTheme(localStorage.getItem("r13end-theme") || "grafit");
} catch (_) {
  applyTheme("grafit");
}
renderCatalog();
renderSummary();

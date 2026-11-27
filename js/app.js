/* ==========================================================================
   It's Apple — app.js
   A small single‑page store: hash router, Arabic/English, cart & favourites
   (saved on this device), WhatsApp checkout. No build step, no libraries.
   ========================================================================== */
(function () {
  "use strict";
  const S = window.STORE, CATS = window.CATEGORIES, BRANDS = window.BRANDS, P = window.PRODUCTS, SERV = window.SERVICES;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem("itsapple." + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("itsapple." + k, JSON.stringify(v)); } catch (e) { } }
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- i18n ---------------- */
  let lang = store.get("lang", "ar");
  const T = {
    ar: {
      home: "الرئيسية", shop: "المتجر", offers: "العروض", scooters: "سكوترات", wholesale: "الجملة", branches: "فروعنا", about: "من نحن",
      search: "ابحث عن سكوتر، سماعة، كفر…", cart: "السلة", wishlist: "المفضلة", lang: "EN",
      promo: "🔥 عروض الجمعة البيضاء على JBL و Anker و Green Lion — شحن لجميع المحافظات 🇸🇾",
      heroEyebrow: "دمشق · الشعلان · منذ أكثر من ٣٦٨ منشور ✦", heroTitle: "كل الإلكترونيات اللي بتحبها، <span>بمحل واحد</span>",
      heroSub: "سكوترات كهربائية، سماعات، شواحن، كفرات وحقائب أصلية — جملة ومفرق مع شحن لكل سوريا.",
      shopNow: "تسوّق الآن", seeOffers: "شوف العروض",
      heroEyebrow2: "طبقة فوق طبقة", heroTitle2: "متل لوغو It’s Apple، المتجر مبني طبقات", heroSub2: "كل ورقة ملونة هي قسم كامل من المنتجات الأصلية.",
      heroEyebrow3: "اختار طبقتك", heroTitle3: "اضغط على أي قسم وادخل عليه", heroSub3: "سكوترات، صوتيات، طاقة، حقائب، إكسسوارات، منزل ذكي وتصوير.",
      heroEyebrow4: "+47.9 ألف متابع بيثقوا فينا", heroTitle4: "It’s Apple — أكبر تشكيلة إلكترونيات في سوريا", startShopping: "ابدأ التسوق", findScooter: "اختار سكوترك",
      scroll: "مرّر للأسفل",
      cats: "تسوّق حسب القسم", catsSub: "كل بطاقة بتفتح صفحة القسم مع كل منتجاته", items: "منتج", viewAll: "عرض الكل",
      best: "الأكثر طلباً", bestSub: "منتجات بأسعار منشورة من محلنا", offersTitle: "عروض الجمعة البيضاء", offersSub: "خصومات لفترة محدودة — الكمية محدودة",
      scooterSpot: "سكوترات كهربائية لكل مشوار", scooterSpotSub: "من 400 واط للمشاوير اليومية حتى 2000 واط للطلعات — مع المواصفات والأسعار.",
      compare: "قارن السكوترات", finder: "ساعدني أختار",
      brands: "ماركات أصلية", brandsSub: "اضغط على الماركة لتشوف كل منتجاتها",
      services: "ليش It’s Apple؟", reels: "تابعنا على إنستغرام", reelsSub: "عروض يومية، منتجات جديدة وفيديوهات تجربة",
      follow: "تابع @its_apple_110",
      priceOnRequest: "السعر عند الطلب", from: "يبدأ من", add: "أضف للسلة", added: "انضاف للسلة ✓", ask: "اسأل عن السعر", buyNow: "اطلب عبر واتساب",
      inStock: "متوفر في المحل", qty: "الكمية", color: "اللون", specs: "المواصفات", related: "منتجات مشابهة", share: "مشاركة", copied: "تم نسخ الرابط",
      brand: "الماركة", category: "القسم", sypNote: "السعر بالليرة تقريبي حسب سعر الصرف", all: "الكل", sort: "الترتيب", sortDefault: "المقترح", sortLow: "السعر: من الأقل", sortHigh: "السعر: من الأعلى",
      emptyCart: "السلة فاضية", emptyCartSub: "ضيف منتجات وارجع لهون", continueShopping: "كمّل تسوق", subtotal: "المجموع", checkout: "إتمام الطلب",
      onRequestNote: "بعض المنتجات سعرها عند الطلب — منأكد السعر معك على واتساب.", remove: "حذف",
      checkoutTitle: "معلومات التوصيل", name: "الاسم الكامل", phone: "رقم الموبايل", gov: "المحافظة", address: "المنطقة والعنوان بالتفصيل", notes: "ملاحظات (اختياري)",
      method: "طريقة الاستلام", delivery: "توصيل للبيت", pickup: "استلام من فرع الشعلان", pay: "طريقة الدفع", cod: "الدفع عند الاستلام", shamcash: "شام كاش", transfer: "حوالة",
      sendOrder: "أرسل الطلب على واتساب", summary: "ملخص الطلب", required: "هذا الحقل مطلوب", badPhone: "اكتب رقم موبايل سوري صحيح (09xxxxxxxx)",
      doneTitle: "تم تجهيز طلبك! 🎉", doneSub: "فتحنا واتساب مع رسالة الطلب جاهزة — بس اضغط إرسال. إذا ما انفتح، اضغط الزر تحت.", orderNo: "رقم الطلب", openWa: "افتح واتساب",
      emptyWish: "ما في منتجات بالمفضلة", emptyWishSub: "اضغط ♡ على أي منتج ليوصل لهون",
      results: "نتائج البحث عن", noResults: "ما لقينا شي. جرّب كلمة تانية أو تصفح الأقسام.",
      notFound: "الصفحة مو موجودة", backHome: "رجوع للرئيسية",
      wholesaleForm: "نموذج طلب جملة", shopName: "اسم المحل", city: "المدينة", interest: "شو المنتجات اللي بتهمك؟", sendWholesale: "أرسل طلب الجملة",
      finderTitle: "اختار سكوترك بثلاث أسئلة", finderSub: "جاوب ومنقترح عليك السكوتر الأنسب من محلنا", q1: "قديش وزنك تقريباً؟", q2: "شو نوع المشاوير؟", q3: "شو أهم شي عندك؟",
      w1: "أقل من 90 كغ", w2: "90 – 130 كغ", w3: "أكتر من 130 كغ", r1: "مشاوير قصيرة بالمدينة", r2: "طلعات ونزلات وطرقات مكسرة", r3: "مسافات أطول",
      g1: "أوفر سعر", g2: "قوة وثبات", g3: "مقاومة ماء وراحة", recommend: "ننصحك بـ", why: "ليش؟", viewProduct: "شوف المنتج", retry: "جرّب من جديد", next: "التالي",
      branch: "الفروع", hours: "أوقات الدوام", hoursVal: "يومياً — اسألنا على واتساب عن الدوام", openMaps: "افتح على الخريطة", call: "اتصل", whatsapp: "واتساب",
      footerAbout: "متجر إلكترونيات في الشعلان — دمشق. جملة ومفرق، بضاعة أصلية وشحن لجميع المحافظات.", quick: "روابط سريعة", contact: "تواصل",
      rights: "جميع الحقوق محفوظة", demo: "الصور والأسعار من حساب المتجر على إنستغرام — الأسعار قابلة للتغيير، أكدها على واتساب.",
      newBadge: "جديد", hotBadge: "الأكثر طلباً", offerBadge: "عرض", menu: "القائمة", more: "المزيد", details: "التفاصيل",
      catPage: "كل منتجات القسم", brandPage: "كل منتجات", recent: "شاهدتها مؤخراً", favAdd: "انضاف للمفضلة ♥", favRemove: "انشال من المفضلة",
      orderMsgTitle: "طلب جديد من موقع It's Apple", total: "المجموع", deliveryTo: "التوصيل إلى", payment: "الدفع", customer: "الزبون", onRequest: "يُرجى تأكيد السعر"
    },
    en: {
      home: "Home", shop: "Shop", offers: "Offers", scooters: "Scooters", wholesale: "Wholesale", branches: "Branches", about: "About",
      search: "Search scooters, earbuds, cases…", cart: "Cart", wishlist: "Favourites", lang: "ع",
      promo: "🔥 White Friday deals on JBL, Anker & Green Lion — delivery to every governorate 🇸🇾",
      heroEyebrow: "Damascus · Shaalan ✦", heroTitle: "All the electronics you love, <span>in one shop</span>",
      heroSub: "E‑scooters, earbuds, chargers, cases and genuine bags — wholesale & retail, shipped across Syria.",
      shopNow: "Shop now", seeOffers: "See offers",
      heroEyebrow2: "Layer on layer", heroTitle2: "Like the It’s Apple logo, the store is built in layers", heroSub2: "Every coloured sheet is a whole department of genuine products.",
      heroEyebrow3: "Pick your layer", heroTitle3: "Tap any department to step in", heroSub3: "Scooters, audio, power, bags, accessories, smart home and creators.",
      heroEyebrow4: "47.9K followers trust us", heroTitle4: "It’s Apple — Syria’s widest range of electronics", startShopping: "Start shopping", findScooter: "Find my scooter",
      scroll: "Scroll",
      cats: "Shop by department", catsSub: "Every card opens its department page", items: "items", viewAll: "View all",
      best: "Most wanted", bestSub: "Products with prices published by our shop", offersTitle: "White Friday deals", offersSub: "Limited‑time discounts — limited stock",
      scooterSpot: "E‑scooters for every ride", scooterSpotSub: "From 400 W city scooters to 2000 W hill climbers — with specs and prices.",
      compare: "Compare scooters", finder: "Help me choose",
      brands: "Genuine brands", brandsSub: "Tap a brand to see all of its products",
      services: "Why It’s Apple?", reels: "Follow us on Instagram", reelsSub: "Daily deals, new arrivals and try‑on videos",
      follow: "Follow @its_apple_110",
      priceOnRequest: "Price on request", from: "From", add: "Add to cart", added: "Added to cart ✓", ask: "Ask for price", buyNow: "Order on WhatsApp",
      inStock: "In stock at the shop", qty: "Quantity", color: "Colour", specs: "Specifications", related: "You may also like", share: "Share", copied: "Link copied",
      brand: "Brand", category: "Department", sypNote: "SYP price is approximate, based on the exchange rate", all: "All", sort: "Sort", sortDefault: "Recommended", sortLow: "Price: low to high", sortHigh: "Price: high to low",
      emptyCart: "Your cart is empty", emptyCartSub: "Add some products and come back", continueShopping: "Continue shopping", subtotal: "Subtotal", checkout: "Checkout",
      onRequestNote: "Some items are priced on request — we confirm the price with you on WhatsApp.", remove: "Remove",
      checkoutTitle: "Delivery details", name: "Full name", phone: "Mobile number", gov: "Governorate", address: "Area & full address", notes: "Notes (optional)",
      method: "Delivery method", delivery: "Home delivery", pickup: "Pick up in Shaalan", pay: "Payment", cod: "Cash on delivery", shamcash: "Sham Cash", transfer: "Money transfer",
      sendOrder: "Send order on WhatsApp", summary: "Order summary", required: "This field is required", badPhone: "Enter a valid Syrian mobile (09xxxxxxxx)",
      doneTitle: "Your order is ready! 🎉", doneSub: "WhatsApp opened with your order message — just press send. If it didn’t open, use the button below.", orderNo: "Order no.", openWa: "Open WhatsApp",
      emptyWish: "No favourites yet", emptyWishSub: "Tap ♡ on any product to save it here",
      results: "Results for", noResults: "Nothing found. Try another word or browse the departments.",
      notFound: "Page not found", backHome: "Back home",
      wholesaleForm: "Wholesale request", shopName: "Shop name", city: "City", interest: "Which products interest you?", sendWholesale: "Send wholesale request",
      finderTitle: "Find your scooter in 3 questions", finderSub: "Answer and we’ll suggest the best scooter from our shop", q1: "Roughly how much do you weigh?", q2: "What kind of rides?", q3: "What matters most?",
      w1: "Under 90 kg", w2: "90 – 130 kg", w3: "Over 130 kg", r1: "Short city trips", r2: "Hills and rough roads", r3: "Longer distances",
      g1: "Best price", g2: "Power & stability", g3: "Water resistance & comfort", recommend: "We recommend", why: "Why?", viewProduct: "View product", retry: "Start again", next: "Next",
      branch: "Branches", hours: "Opening hours", hoursVal: "Daily — ask us on WhatsApp", openMaps: "Open in Maps", call: "Call", whatsapp: "WhatsApp",
      footerAbout: "Electronics shop in Shaalan, Damascus. Wholesale & retail, genuine products, delivery to every governorate.", quick: "Quick links", contact: "Contact",
      rights: "All rights reserved", demo: "Photos and prices come from the shop’s Instagram — prices may change, confirm on WhatsApp.",
      newBadge: "New", hotBadge: "Popular", offerBadge: "Offer", menu: "Menu", more: "More", details: "Details",
      catPage: "All products in this department", brandPage: "All products by", recent: "Recently viewed", favAdd: "Added to favourites ♥", favRemove: "Removed from favourites",
      orderMsgTitle: "New order from the It's Apple website", total: "Total", deliveryTo: "Deliver to", payment: "Payment", customer: "Customer", onRequest: "please confirm price"
    }
  };
  const t = (k) => (T[lang][k] ?? T.ar[k] ?? k);
  const L = (o) => (o ? (o[lang] ?? o.ar ?? o) : "");

  const GOVS = { ar: ["دمشق", "ريف دمشق", "حلب", "حمص", "حماة", "اللاذقية", "طرطوس", "إدلب", "درعا", "السويداء", "القنيطرة", "دير الزور", "الرقة", "الحسكة"],
    en: ["Damascus", "Rif Dimashq", "Aleppo", "Homs", "Hama", "Latakia", "Tartus", "Idlib", "Daraa", "As‑Suwayda", "Quneitra", "Deir ez‑Zor", "Raqqa", "Al‑Hasakah"] };

  /* ---------------- helpers ---------------- */
  const byId = (id) => P.find((p) => p.id === id);
  const catOf = (id) => CATS.find((c) => c.id === id);
  const brandOf = (id) => BRANDS.find((b) => b.id === id);
  const usd = (p) => (p.price != null ? p.price : p.syp ? p.syp / S.sypRate : null);
  const fmtUSD = (n) => "$" + (Math.round(n * 10) / 10).toLocaleString("en-US");
  const fmtSYP = (n) => Math.round(n).toLocaleString(lang === "ar" ? "ar-SY" : "en-US") + (lang === "ar" ? " ل.س" : " SYP");
  function priceHTML(p, big) {
    const u = usd(p);
    if (u == null) return `<span class="price ask">${t("priceOnRequest")}</span>`;
    if (p.syp) return `<span class="price ${big ? "big" : ""}">${p.from ? `<small>${t("from")}</small> ` : ""}${fmtSYP(p.syp)}</span><span class="price-alt">≈ ${fmtUSD(u)}</span>`;
    return `<span class="price ${big ? "big" : ""}">${fmtUSD(u)}</span><span class="price-alt">≈ ${fmtSYP(u * S.sypRate)}</span>`;
  }
  const thumb = (p, cls = "") => p.img
    ? `<img class="pimg ${cls}" src="${p.img}" alt="${esc(L(p.name))}" loading="lazy" decoding="async">`
    : `<div class="pimg art ${cls}">${window.paperArt(p.illus, L(p.name))}</div>`;
  const badgeHTML = (p) => (p.badges || []).map((b) => `<span class="badge b-${b}">${t(b + "Badge")}</span>`).join("");
  const waLink = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;

  /* ---------------- cart & favourites ---------------- */
  let cart = store.get("cart", []);      // [{id, v, q}]
  let wish = store.get("wish", []);
  let recent = store.get("recent", []);
  const saveCart = () => { store.set("cart", cart); updateCounts(); };
  function addToCart(id, v = 0, q = 1) {
    const line = cart.find((l) => l.id === id && l.v === v);
    if (line) line.q += q; else cart.push({ id, v, q });
    saveCart(); toast(t("added")); bump($("#cartBtn"));
  }
  const cartCount = () => cart.reduce((a, l) => a + l.q, 0);
  const cartTotal = () => cart.reduce((a, l) => { const p = byId(l.id); const u = p && usd(p); return a + (u ? u * l.q : 0); }, 0);
  function toggleWish(id) {
    const i = wish.indexOf(id);
    if (i > -1) { wish.splice(i, 1); toast(t("favRemove")); } else { wish.push(id); toast(t("favAdd")); }
    store.set("wish", wish); updateCounts();
    $$(`[data-wish="${id}"]`).forEach((b) => b.classList.toggle("on", wish.includes(id)));
  }
  function updateCounts() {
    const c = cartCount();
    $("#cartCount").textContent = c || ""; $("#wishCount").textContent = wish.length || "";
    const tb = $("#tabCart"); if (tb) tb.textContent = c || "";
    if ($("#drawer").classList.contains("open")) renderDrawer();
  }
  function bump(el) { if (!el) return; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  let toastT;
  function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2200); }

  /* ---------------- components ---------------- */
  function card(p) {
    const c = catOf(p.cat);
    return `<article class="pcard reveal" style="--c:${c.color}">
      <a class="pcard-media" href="#/p/${p.id}" aria-label="${esc(L(p.name))}">${thumb(p)}<span class="badges">${badgeHTML(p)}</span></a>
      <button class="wish ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="${t("wishlist")}">${icon("heart")}</button>
      <div class="pcard-body">
        <a class="pcard-brand" href="#/b/${p.brand}">${esc(brandOf(p.brand)?.name || "")}</a>
        <h3 class="pcard-title"><a href="#/p/${p.id}">${esc(L(p.name))}</a></h3>
        <div class="pcard-foot"><div class="prices">${priceHTML(p)}</div>
          <button class="add" data-add="${p.id}" aria-label="${t("add")}">${icon("plus")}</button></div>
      </div>
    </article>`;
  }
  const grid = (list) => `<div class="pgrid">${list.map(card).join("")}</div>`;
  const crumbs = (arr) => `<nav class="crumbs" aria-label="breadcrumb"><a href="#/">${t("home")}</a>${arr.map(([h, l]) => h ? `<span>›</span><a href="${h}">${esc(l)}</a>` : `<span>›</span><b>${esc(l)}</b>`).join("")}</nav>`;
  const sectionHead = (title, sub, link) => `<div class="sec-head reveal"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div>${link ? `<a class="more-link" href="${link}">${t("viewAll")} ${icon("arrow", "flip")}</a>` : ""}</div>`;

  function catCards() {
    return `<div class="cat-grid">${CATS.map((c, i) => {
      const n = P.filter((p) => p.cat === c.id).length;
      const sample = P.find((p) => p.cat === c.id && p.img);
      return `<a class="cat-card reveal" href="#/c/${c.id}" style="--c:${c.color};--d:${i * 60}ms">
        <span class="cat-layer l1"></span><span class="cat-layer l2"></span>
        <span class="cat-ic">${paperIcon(c.icon, c.color)}</span>
        <span class="cat-name">${esc(L(c))}</span><span class="cat-tag">${esc(L(c.tag))}</span>
        <span class="cat-n">${n} ${t("items")} ${icon("arrow", "flip")}</span>
        ${sample ? `<img class="cat-peek" src="${sample.img}" alt="" loading="lazy">` : ""}
      </a>`;
    }).join("")}</div>`;
  }

  /* ---------------- views ---------------- */
  let destroyHero = null;
  const V = {};

  V.home = () => {
    const hero = `<div id="heroMount"></div>`;
    const best = ["rohan-s4b", "sc-liberty4nc", "xiaomi-x20pro", "gl-valencia", "sc-liberty5promax", "gl-hydro-mop", "onvo-mx01", "gl-airo"].map(byId);
    const offers = P.filter((p) => (p.badges || []).includes("offer")).slice(0, 4);
    const scoots = P.filter((p) => p.cat === "scooters");
    return `${hero}
    <section class="wrap sec">${sectionHead(t("cats"), t("catsSub"), "#/shop")}${catCards()}</section>

    <section class="wrap sec">${sectionHead(t("best"), t("bestSub"), "#/shop")}${grid(best)}</section>

    <section class="scoot-band">
      <div class="wrap scoot-inner">
        <div class="scoot-copy reveal">
          <p class="eyebrow light">${icon("sparkle")} ${t("scooters")}</p>
          <h2>${t("scooterSpot")}</h2><p>${t("scooterSpotSub")}</p>
          <div class="hero-cta"><a class="btn btn-light" href="#/c/scooters">${t("viewAll")}</a><a class="btn btn-ghost light" href="#/scooter-finder">${t("finder")}</a></div>
        </div>
        <div class="scoot-table reveal">
          <table><thead><tr><th></th><th>${L(SPEC_LABELS.speed)}</th><th>${L(SPEC_LABELS.motor)}</th><th>${L(SPEC_LABELS.load)}</th><th></th></tr></thead>
          <tbody>${scoots.map((p) => { const s = Object.fromEntries(p.specs); return `<tr onclick="location.hash='#/p/${p.id}'"><td><a href="#/p/${p.id}"><img src="${p.img}" alt="">${esc(L(p.name).replace(/^سكوتر |\s*Scooter$/g, ""))}</a></td><td>${s.speed}</td><td>${s.motor}</td><td>${s.load}</td><td class="tp">${fmtUSD(p.price)}</td></tr>`; }).join("")}</tbody></table>
        </div>
      </div>
    </section>

    <section class="wrap sec">${sectionHead(t("offersTitle"), t("offersSub"), "#/offers")}${grid(offers)}</section>

    <section class="wrap sec">${sectionHead(t("services"))}
      <div class="serv-grid">${SERV.map((s, i) => `<a class="serv reveal" href="#/service/${s.id}" style="--c:${s.color};--d:${i * 70}ms">${paperIcon(s.icon, s.color)}<b>${esc(L(s))}</b><span>${esc(L(s.short))}</span><em>${t("details")} ${icon("arrow", "flip")}</em></a>`).join("")}</div>
    </section>

    <section class="wrap sec">${sectionHead(t("brands"), t("brandsSub"))}
      <div class="brand-cloud reveal">${BRANDS.map((b) => `<a href="#/b/${b.id}">${esc(b.name)}</a>`).join("")}</div>
    </section>

    ${recentStrip()}

    <section class="wrap sec">
      <a class="insta-card reveal" href="${S.instagram}" target="_blank" rel="noopener">
        <div class="insta-stack"><img src="assets/img/gl-monarch-clutch.webp" alt=""><img src="assets/img/scooter-onvo-mx01.webp" alt=""><img src="assets/img/sc-liberty5promax.webp" alt=""></div>
        <div><p class="eyebrow">${icon("insta")} @its_apple_110</p><h2>${t("reels")}</h2><p>${t("reelsSub")}</p><span class="btn btn-primary">${t("follow")}</span></div>
      </a>
    </section>`;
  };
  V.home.after = () => {
    destroyHero = window.mountHero($("#heroMount"), { lang, t, catName: (id) => L(catOf(id)), catShort: (id) => L(catOf(id).short) });
  };

  function recentStrip() {
    const list = recent.map(byId).filter(Boolean).slice(0, 4);
    if (!list.length) return "";
    return `<section class="wrap sec">${sectionHead(t("recent"))}${grid(list)}</section>`;
  }

  function listing({ title, sub, list, crumbsArr, color, chips }) {
    const state = { sort: "d", brand: "all" };
    const brandsIn = [...new Set(list.map((p) => p.brand))];
    const html = `<section class="page-hero" style="--c:${color || "#6C73D6"}"><div class="wrap">${crumbs(crumbsArr)}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}${chips || ""}</div><span class="ph-blob"></span><span class="ph-blob b2"></span></section>
      <section class="wrap sec tight">
        <div class="toolbar">
          <div class="chips" id="brandChips"><button class="chip on" data-b="all">${t("all")}</button>${brandsIn.map((b) => `<button class="chip" data-b="${b}">${esc(brandOf(b)?.name)}</button>`).join("")}</div>
          <label class="sort">${icon("filter")}<select id="sortSel" aria-label="${t("sort")}"><option value="d">${t("sortDefault")}</option><option value="l">${t("sortLow")}</option><option value="h">${t("sortHigh")}</option></select></label>
        </div>
        <div id="listOut">${grid(list)}</div>
      </section>`;
    const after = () => {
      const draw = () => {
        let l = list.filter((p) => state.brand === "all" || p.brand === state.brand);
        if (state.sort !== "d") l = [...l].sort((a, b) => { const ua = usd(a) ?? 1e9, ub = usd(b) ?? 1e9; return state.sort === "l" ? ua - ub : (usd(b) ?? -1) - (usd(a) ?? -1); });
        $("#listOut").innerHTML = grid(l); reveal();
      };
      $$("#brandChips .chip").forEach((c) => c.onclick = () => { state.brand = c.dataset.b; $$("#brandChips .chip").forEach((x) => x.classList.toggle("on", x === c)); draw(); });
      $("#sortSel").onchange = (e) => { state.sort = e.target.value; draw(); };
    };
    return { html, after };
  }

  V.shop = () => {
    const chips = `<div class="cat-pills">${CATS.map((c) => `<a href="#/c/${c.id}" style="--c:${c.color}">${paperIcon(c.icon, c.color)}${esc(L(c))}</a>`).join("")}</div>`;
    return listing({ title: t("shop"), sub: t("footerAbout"), list: P, crumbsArr: [[null, t("shop")]], chips });
  };
  V.cat = (id) => {
    const c = catOf(id); if (!c) return V.nf();
    const others = `<div class="cat-pills">${CATS.filter((x) => x.id !== id).map((x) => `<a href="#/c/${x.id}" style="--c:${x.color}">${paperIcon(x.icon, x.color)}${esc(L(x))}</a>`).join("")}</div>`;
    const extra = id === "scooters" ? `<div class="hero-cta"><a class="btn btn-primary" href="#/scooter-finder">${t("finder")}</a></div>` : "";
    return listing({ title: L(c), sub: L(c.tag), list: P.filter((p) => p.cat === id), crumbsArr: [["#/shop", t("shop")], [null, L(c)]], color: c.color, chips: extra + others });
  };
  V.brand = (id) => {
    const b = brandOf(id); if (!b) return V.nf();
    return listing({ title: b.name, sub: `${t("brandPage")} ${b.name}`, list: P.filter((p) => p.brand === id), crumbsArr: [["#/shop", t("shop")], [null, b.name]] });
  };
  V.offers = () => listing({ title: t("offersTitle"), sub: t("offersSub"), list: P.filter((p) => (p.badges || []).some((b) => b === "offer" || b === "hot")), crumbsArr: [[null, t("offers")]], color: "#F7882F" });
  V.search = (q) => {
    q = decodeURIComponent(q || "");
    const list = searchProducts(q);
    const r = listing({ title: `${t("results")} “${esc(q)}”`, sub: list.length ? `${list.length} ${t("items")}` : t("noResults"), list, crumbsArr: [[null, t("results")]] });
    if (!list.length) r.html += `<section class="wrap sec">${catCards()}</section>`;
    return r;
  };
  V.wishlist = () => {
    const list = wish.map(byId).filter(Boolean);
    if (!list.length) return emptyState(t("emptyWish"), t("emptyWishSub"), "heart");
    return listing({ title: t("wishlist"), list, crumbsArr: [[null, t("wishlist")]], color: "#EE6AB0" });
  };

  V.product = (id) => {
    const p = byId(id); if (!p) return V.nf();
    recent = [id, ...recent.filter((x) => x !== id)].slice(0, 8); store.set("recent", recent);
    const c = catOf(p.cat), b = brandOf(p.brand);
    const related = P.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const specs = (p.specs || []).map(([k, v]) => `<tr><th>${esc(L(SPEC_LABELS[k]) || k)}</th><td>${esc(k === "stock" ? (lang === "ar" ? "اسأل على واتساب" : v) : typeof v === "object" ? L(v) : v)}</td></tr>`).join("");
    const html = `<section class="wrap sec pdp">
      ${crumbs([["#/c/" + c.id, L(c)], [null, L(p.name)]])}
      <div class="pdp-grid">
        <div class="pdp-media reveal" style="--c:${c.color}">
          <span class="pdp-layer"></span>
          <div class="pdp-main" id="pdpMain">${thumb(p, "big")}</div>
          <span class="badges">${badgeHTML(p)}</span>
        </div>
        <div class="pdp-info reveal">
          <a class="pcard-brand" href="#/b/${p.brand}">${esc(b?.name)}</a>
          <h1>${esc(L(p.name))}</h1>
          <p class="pdp-desc">${esc(L(p.desc))}</p>
          <div class="pdp-price">${priceHTML(p, true)}</div>
          ${usd(p) != null ? `<p class="fine">${t("sypNote")} (1$ ≈ ${S.sypRate} ${lang === "ar" ? "ل.س" : "SYP"})</p>` : ""}
          <p class="stock">${icon("check")} ${t("inStock")}</p>
          ${p.variants ? `<div class="opt"><span>${t("color")}: <b id="vName">${esc(L(p.variants[0]))}</b></span><div class="swatches">${p.variants.map((v, i) => `<button class="sw ${i ? "" : "on"}" data-v="${i}" style="--s:${v.hex}" aria-label="${esc(L(v))}"></button>`).join("")}</div></div>` : ""}
          <div class="opt"><span>${t("qty")}</span><div class="stepper"><button id="qMinus" aria-label="-">${icon("minus")}</button><output id="qVal">1</output><button id="qPlus" aria-label="+">${icon("plus")}</button></div></div>
          <div class="pdp-actions">
            <button class="btn btn-primary" id="pdpAdd">${icon("cart")} ${t("add")}</button>
            <a class="btn btn-wa" id="pdpWa" target="_blank" rel="noopener" href="#">${icon("wa")} ${usd(p) == null ? t("ask") : t("buyNow")}</a>
            <button class="icon-btn wish ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="${t("wishlist")}">${icon("heart")}</button>
            <button class="icon-btn" id="pdpShare" aria-label="${t("share")}">${icon("share")}</button>
          </div>
          <div class="perks">${SERV.slice(0, 3).map((s) => `<a href="#/service/${s.id}" style="--c:${s.color}">${paperIcon(s.icon, s.color)}<span>${esc(L(s))}</span></a>`).join("")}</div>
          ${specs ? `<h2 class="h3">${t("specs")}</h2><table class="spec">${specs}<tr><th>${t("brand")}</th><td><a href="#/b/${p.brand}">${esc(b?.name)}</a></td></tr><tr><th>${t("category")}</th><td><a href="#/c/${c.id}">${esc(L(c))}</a></td></tr></table>` : ""}
        </div>
      </div>
      <div class="buybar" id="buyBar" aria-hidden="true"><span class="bb-name">${esc(L(p.name))}<b>${usd(p) != null ? fmtUSD(usd(p)) : t("priceOnRequest")}</b></span><button class="btn btn-primary" id="bbAdd" tabindex="-1">${icon("cart")} ${t("add")}</button></div>
    </section>
    ${related.length ? `<section class="wrap sec">${sectionHead(t("related"), "", "#/c/" + c.id)}${grid(related)}</section>` : ""}`;
    const after = () => {
      let q = 1, v = 0;
      const waMsg = () => `${lang === "ar" ? "مرحبا، بدي اطلب:" : "Hi, I’d like to order:"}\n• ${L(p.name)}${p.variants ? " — " + L(p.variants[v]) : ""} × ${q}\n${location.href}`;
      const sync = () => { $("#qVal").textContent = q; $("#pdpWa").href = waLink(waMsg()); };
      $("#qMinus").onclick = () => { q = Math.max(1, q - 1); sync(); };
      $("#qPlus").onclick = () => { q = Math.min(20, q + 1); sync(); };
      $$(".sw").forEach((s) => s.onclick = () => {
        v = +s.dataset.v; $$(".sw").forEach((x) => x.classList.toggle("on", x === s));
        $("#vName").textContent = L(p.variants[v]);
        const img = $("#pdpMain img"); img.classList.add("swap"); setTimeout(() => { img.src = p.variants[v].img; img.classList.remove("swap"); }, 160);
        sync();
      });
      $("#pdpAdd").onclick = () => addToCart(p.id, v, q);
      $("#bbAdd").onclick = () => addToCart(p.id, v, q);
      const bar = $("#buyBar");
      document.body.appendChild(bar); // outside #app: its page-in animation would pin "fixed" to the page instead of the screen
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(([e]) => {
          const show = !e.isIntersecting && e.boundingClientRect.top < 0;
          bar.classList.toggle("show", show); bar.setAttribute("aria-hidden", !show); $("#bbAdd").tabIndex = show ? 0 : -1;
        }).observe($(".pdp-actions"));
      }
      $("#pdpShare").onclick = async () => {
        try { if (navigator.share) await navigator.share({ title: L(p.name), url: location.href }); else { await navigator.clipboard.writeText(location.href); toast(t("copied")); } } catch (e) { }
      };
      sync();
    };
    return { html, after, title: L(p.name) };
  };

  function emptyState(title, sub, ic) {
    return `<section class="wrap sec empty"><div class="empty-art">${paperArt(ic === "heart" ? "speaker2" : "powerbank")}</div><h1>${title}</h1><p>${sub}</p><a class="btn btn-primary" href="#/shop">${t("continueShopping")}</a></section>`;
  }

  function lineHTML(l, i, compact) {
    const p = byId(l.id); if (!p) return "";
    const u = usd(p), img = p.variants ? { ...p, img: p.variants[l.v]?.img || p.img } : p;
    return `<div class="line">
      <a href="#/p/${p.id}" class="line-img">${thumb(img)}</a>
      <div class="line-body"><a href="#/p/${p.id}"><b>${esc(L(p.name))}</b></a>${p.variants ? `<small>${esc(L(p.variants[l.v]))}</small>` : ""}
        <div class="line-row"><div class="stepper sm"><button data-dec="${i}" aria-label="-">${icon("minus")}</button><output>${l.q}</output><button data-inc="${i}" aria-label="+">${icon("plus")}</button></div>
        <span class="line-price">${u != null ? fmtUSD(u * l.q) : `<em>${t("priceOnRequest")}</em>`}</span></div></div>
      <button class="line-x" data-rm="${i}" aria-label="${t("remove")}">${icon("trash")}</button>
    </div>`;
  }
  function bindLines(scope, rerender) {
    $$("[data-inc]", scope).forEach((b) => b.onclick = () => { cart[+b.dataset.inc].q++; saveCart(); rerender(); });
    $$("[data-dec]", scope).forEach((b) => b.onclick = () => { const l = cart[+b.dataset.dec]; l.q > 1 ? l.q-- : cart.splice(+b.dataset.dec, 1); saveCart(); rerender(); });
    $$("[data-rm]", scope).forEach((b) => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); rerender(); });
  }
  const totalsHTML = () => {
    const tot = cartTotal(), onReq = cart.some((l) => usd(byId(l.id) || {}) == null);
    return `<div class="totals"><span>${t("subtotal")}</span><b>${fmtUSD(tot)}</b></div><p class="fine">≈ ${fmtSYP(tot * S.sypRate)}</p>${onReq ? `<p class="note">${t("onRequestNote")}</p>` : ""}`;
  };

  V.cart = () => {
    if (!cart.length) return emptyState(t("emptyCart"), t("emptyCartSub"));
    const html = `<section class="wrap sec">${crumbs([[null, t("cart")]])}<h1 class="page-title">${t("cart")}</h1>
      <div class="cart-grid"><div class="lines" id="cartLines">${cart.map((l, i) => lineHTML(l, i)).join("")}</div>
      <aside class="sum-card"><div id="cTotals">${totalsHTML()}</div><a class="btn btn-primary block" href="#/checkout">${t("checkout")}</a><a class="btn btn-ghost block" href="#/shop">${t("continueShopping")}</a></aside></div></section>`;
    const rer = () => { if (!cart.length) return route(); $("#cartLines").innerHTML = cart.map((l, i) => lineHTML(l, i)).join(""); $("#cTotals").innerHTML = totalsHTML(); bindLines($("#cartLines"), rer); };
    return { html, after: () => bindLines($("#cartLines"), rer) };
  };

  V.checkout = () => {
    if (!cart.length) return emptyState(t("emptyCart"), t("emptyCartSub"));
    const govs = GOVS[lang];
    const html = `<section class="wrap sec">${crumbs([["#/cart", t("cart")], [null, t("checkout")]])}<h1 class="page-title">${t("checkoutTitle")}</h1>
      <div class="cart-grid">
        <form class="form" id="coForm" novalidate>
          <div class="field"><label for="fName">${t("name")}</label><input id="fName" name="name" autocomplete="name" required><small></small></div>
          <div class="field"><label for="fPhone">${t("phone")}</label><input id="fPhone" name="phone" type="tel" inputmode="tel" dir="ltr" placeholder="09xx xxx xxx" autocomplete="tel" required><small></small></div>
          <fieldset class="field"><legend>${t("method")}</legend><div class="seg">
            <label><input type="radio" name="method" value="delivery" checked><span>${icon("home")} ${t("delivery")}</span></label>
            <label><input type="radio" name="method" value="pickup"><span>${icon("pin")} ${t("pickup")}</span></label></div></fieldset>
          <div class="addr">
            <div class="field"><label for="fGov">${t("gov")}</label><select id="fGov" name="gov">${govs.map((g) => `<option>${g}</option>`).join("")}</select></div>
            <div class="field"><label for="fAddr">${t("address")}</label><input id="fAddr" name="address" autocomplete="street-address" required><small></small></div>
          </div>
          <fieldset class="field"><legend>${t("pay")}</legend><div class="seg three">
            <label><input type="radio" name="pay" value="cod" checked><span>${t("cod")}</span></label>
            <label><input type="radio" name="pay" value="shamcash"><span>${t("shamcash")}</span></label>
            <label><input type="radio" name="pay" value="transfer"><span>${t("transfer")}</span></label></div></fieldset>
          <div class="field"><label for="fNotes">${t("notes")}</label><textarea id="fNotes" name="notes" rows="3"></textarea></div>
          <button class="btn btn-wa block" type="submit">${icon("wa")} ${t("sendOrder")}</button>
        </form>
        <aside class="sum-card"><h2 class="h3">${t("summary")}</h2><div id="coLines">${cart.map((l, i) => lineHTML(l, i)).join("")}</div><div id="coTotals">${totalsHTML()}</div></aside>
      </div></section>`;
    const after = () => {
      const f = $("#coForm");
      // re-render only the summary so the form keeps what the customer typed
      const rer = () => { if (!cart.length) return route(); $("#coLines").innerHTML = cart.map((l, i) => lineHTML(l, i)).join(""); $("#coTotals").innerHTML = totalsHTML(); bindLines($("#coLines"), rer); };
      bindLines($("#coLines"), rer);
      f.method.forEach((r) => r.onchange = () => $(".addr").classList.toggle("off", f.method.value === "pickup"));
      f.onsubmit = (e) => {
        e.preventDefault();
        const need = [f.name, f.phone].concat(f.method.value === "delivery" ? [f.address] : []);
        let ok = true;
        $$(".field small", f).forEach((s) => s.textContent = "");
        need.forEach((el) => { if (!el.value.trim()) { ok = false; el.nextElementSibling.textContent = t("required"); el.parentElement.classList.add("bad"); } else el.parentElement.classList.remove("bad"); });
        const ph = f.phone.value.replace(/[\s-]/g, "").replace(/^\+?963/, "0");
        if (f.phone.value.trim() && !/^09\d{8}$/.test(ph)) { ok = false; f.phone.nextElementSibling.textContent = t("badPhone"); f.phone.parentElement.classList.add("bad"); }
        if (!ok) { $(".bad input", f)?.focus(); return; }
        const no = "IA-" + Date.now().toString(36).toUpperCase().slice(-6);
        const lines = cart.map((l) => { const p = byId(l.id), u = usd(p); return `• ${L(p.name)}${p.variants ? " (" + L(p.variants[l.v]) + ")" : ""} × ${l.q} — ${u != null ? fmtUSD(u * l.q) : t("onRequest")}`; });
        const msg = [`*${t("orderMsgTitle")}*`, `${t("orderNo")}: ${no}`, "", ...lines, "", `${t("total")}: ${fmtUSD(cartTotal())} (≈ ${fmtSYP(cartTotal() * S.sypRate)})`, "",
          `${t("customer")}: ${f.name.value.trim()} — ${ph}`,
          f.method.value === "delivery" ? `${t("deliveryTo")}: ${f.gov.value} — ${f.address.value.trim()}` : `${t("pickup")}`,
          `${t("payment")}: ${t(f.pay.value)}`, f.notes.value.trim() ? `${t("notes")}: ${f.notes.value.trim()}` : ""].filter((x) => x !== undefined).join("\n");
        const url = waLink(msg);
        store.set("lastOrder", { no, url });
        cart = []; saveCart();
        window.open(url, "_blank", "noopener");
        location.hash = "#/done";
      };
    };
    return { html, after };
  };

  V.done = () => {
    const o = store.get("lastOrder", null);
    return `<section class="wrap sec empty"><div class="empty-art">${paperArt("charger")}</div><h1>${t("doneTitle")}</h1>${o ? `<p class="order-no">${t("orderNo")}: <b>${o.no}</b></p>` : ""}<p>${t("doneSub")}</p>
      <div class="hero-cta center">${o ? `<a class="btn btn-wa" href="${o.url}" target="_blank" rel="noopener">${icon("wa")} ${t("openWa")}</a>` : ""}<a class="btn btn-ghost" href="#/shop">${t("continueShopping")}</a></div></section>`;
  };

  V.service = (id) => {
    const s = SERV.find((x) => x.id === id); if (!s) return V.nf();
    const isW = id === "wholesale", isB = id === "pickup";
    const html = `<section class="page-hero" style="--c:${s.color}"><div class="wrap">${crumbs([[null, L(s)]])}<div class="ph-ic">${paperIcon(s.icon, s.color)}</div><h1>${esc(L(s))}</h1><p>${esc(L(s.short))}</p></div><span class="ph-blob"></span><span class="ph-blob b2"></span></section>
    <section class="wrap sec narrow">
      <div class="prose reveal">${L(s.body).map((x) => `<p>${esc(x)}</p>`).join("")}</div>
      ${isB ? branchesBlock() : ""}
      ${isW ? `<form class="form card-form reveal" id="wForm"><h2 class="h3">${t("wholesaleForm")}</h2>
        <div class="field"><label for="wShop">${t("shopName")}</label><input id="wShop" required></div>
        <div class="field"><label for="wCity">${t("city")}</label><select id="wCity">${GOVS[lang].map((g) => `<option>${g}</option>`).join("")}</select></div>
        <div class="field"><label>${t("interest")}</label><div class="checks">${CATS.map((c) => `<label><input type="checkbox" value="${esc(L(c))}"><span>${esc(L(c))}</span></label>`).join("")}</div></div>
        <button class="btn btn-wa block" type="submit">${icon("wa")} ${t("sendWholesale")}</button></form>` : ""}
      <div class="other-serv">${SERV.filter((x) => x.id !== id).map((x) => `<a class="serv sm reveal" href="#/service/${x.id}" style="--c:${x.color}">${paperIcon(x.icon, x.color)}<b>${esc(L(x))}</b><em>${t("details")} ${icon("arrow", "flip")}</em></a>`).join("")}</div>
    </section>`;
    const after = () => {
      const w = $("#wForm"); if (!w) return;
      w.onsubmit = (e) => {
        e.preventDefault();
        if (!$("#wShop").value.trim()) { $("#wShop").focus(); toast(t("required")); return; }
        const ints = $$(".checks input:checked", w).map((c) => c.value).join("، ");
        const msg = `${lang === "ar" ? "طلب جملة من موقع It's Apple" : "Wholesale request from It's Apple website"}\n${t("shopName")}: ${$("#wShop").value.trim()}\n${t("city")}: ${$("#wCity").value}\n${t("interest")} ${ints || "-"}`;
        window.open(waLink(msg), "_blank", "noopener");
      };
    };
    return { html, after, title: L(s) };
  };

  function branchesBlock() {
    return `<div class="branches">${S.branches.map((b, i) => `<div class="branch reveal" style="--c:${i ? "#EE6AB0" : "#6C73D6"}"><span class="bnum">${i + 1}</span><p>${esc(L(b))}</p>
      <div class="branch-act"><a class="btn btn-ghost sm" href="${S.maps}" target="_blank" rel="noopener">${icon("pin")} ${t("openMaps")}</a><a class="btn btn-ghost sm" href="tel:+${S.whatsapp}">${icon("phone")} ${t("call")}</a></div></div>`).join("")}
      <div class="branch hours reveal"><b>${t("hours")}</b><p>${t("hoursVal")}</p><a class="btn btn-wa sm" href="${waLink(lang === "ar" ? "مرحبا، شو أوقات الدوام؟" : "Hi, what are your opening hours?")}" target="_blank" rel="noopener">${icon("wa")} ${t("whatsapp")}</a></div></div>`;
  }
  V.branches = () => ({ html: `<section class="page-hero" style="--c:#9B5BC8"><div class="wrap">${crumbs([[null, t("branches")]])}<h1>${t("branches")}</h1><p>${esc(L(SERV[3].short))}</p></div><span class="ph-blob"></span></section><section class="wrap sec narrow">${branchesBlock()}</section>`, title: t("branches") });

  V.about = () => ({ title: t("about"), html: `<section class="page-hero" style="--c:#6C73D6"><div class="wrap">${crumbs([[null, t("about")]])}<img class="about-logo" src="assets/img/logo-mark.png" alt=""><h1>It’s Apple</h1><p>${t("footerAbout")}</p></div><span class="ph-blob"></span><span class="ph-blob b2"></span></section>
    <section class="wrap sec narrow"><div class="stats reveal"><div><b>47.9K</b><span>${lang === "ar" ? "متابع على إنستغرام" : "Instagram followers"}</span></div><div><b>2</b><span>${lang === "ar" ? "فرع بالشعلان" : "branches in Shaalan"}</span></div><div><b>14</b><span>${lang === "ar" ? "محافظة منشحن لها" : "governorates we ship to"}</span></div><div><b>${BRANDS.length}+</b><span>${lang === "ar" ? "ماركة أصلية" : "genuine brands"}</span></div></div>
    <div class="other-serv">${SERV.map((x) => `<a class="serv sm reveal" href="#/service/${x.id}" style="--c:${x.color}">${paperIcon(x.icon, x.color)}<b>${esc(L(x))}</b><em>${t("details")} ${icon("arrow", "flip")}</em></a>`).join("")}</div>${branchesBlock()}</section>` });

  /* Scooter finder — 3 questions → a recommendation with reasons */
  V.finder = () => {
    const Q = [["q1", ["w1", "w2", "w3"]], ["q2", ["r1", "r2", "r3"]], ["q3", ["g1", "g2", "g3"]]];
    const html = `<section class="page-hero" style="--c:#F7882F"><div class="wrap">${crumbs([["#/c/scooters", L(catOf("scooters"))], [null, t("finder")]])}<h1>${t("finderTitle")}</h1><p>${t("finderSub")}</p></div><span class="ph-blob"></span><span class="ph-blob b2"></span></section>
      <section class="wrap sec narrow"><div class="finder" id="finder"></div></section>`;
    const after = () => {
      const ans = []; const box = $("#finder");
      const step = () => {
        if (ans.length < 3) {
          const [q, opts] = Q[ans.length];
          box.innerHTML = `<div class="f-prog">${Q.map((_, i) => `<i class="${i <= ans.length ? "on" : ""}"></i>`).join("")}</div><h2>${t(q)}</h2><div class="f-opts">${opts.map((o, i) => `<button class="f-opt" data-i="${i}"><span>${i + 1}</span>${t(o)}</button>`).join("")}</div>`;
          $$(".f-opt", box).forEach((b) => b.onclick = () => { ans.push(+b.dataset.i); step(); });
        } else {
          const [w, r, g] = ans;
          let id = "rohan-gmax2", why = [];
          if (w === 2 || r === 1 || g === 1) { id = "rohan-s4b"; why.push(lang === "ar" ? "محرك 2000 واط وحمولة 180 كغ للطلعات" : "2000 W motor and 180 kg load for hills"); }
          else if (g === 2 || r === 2) { id = "onvo-mx01"; why.push(lang === "ar" ? "مقاوم للماء مع بطارية 48 فولت" : "Water resistant with a 48 V battery"); }
          else if (w === 1) { id = "rohan-g3"; why.push(lang === "ar" ? "800 واط مع تعليق مزدوج لثبات أكبر" : "800 W with dual suspension for stability"); }
          else why.push(lang === "ar" ? "أوفر خيار للمشاوير اليومية القصيرة" : "The best‑value option for short daily trips");
          const p = byId(id);
          box.innerHTML = `<div class="f-result"><div class="f-img">${thumb(p)}</div><div><p class="eyebrow">${t("recommend")}</p><h2>${esc(L(p.name))}</h2><div class="pdp-price">${priceHTML(p, true)}</div><p><b>${t("why")}</b> ${esc(why.join(" · "))}</p>
            <table class="spec">${p.specs.map(([k, v]) => `<tr><th>${esc(L(SPEC_LABELS[k]))}</th><td>${esc(v)}</td></tr>`).join("")}</table>
            <div class="hero-cta"><a class="btn btn-primary" href="#/p/${p.id}">${t("viewProduct")}</a><button class="btn btn-ghost" id="fRetry">${t("retry")}</button></div></div></div>`;
          $("#fRetry").onclick = () => { ans.length = 0; step(); };
        }
      };
      step();
    };
    return { html, after, title: t("finder") };
  };

  V.nf = () => `<section class="wrap sec empty"><div class="empty-art">${paperArt("ssd")}</div><h1>${t("notFound")}</h1><a class="btn btn-primary" href="#/">${t("backHome")}</a></section>`;

  /* ---------------- search ---------------- */
  const norm = (s) => String(s).toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[ً-ْ]/g, "");
  function searchProducts(q) {
    const n = norm(q.trim()); if (!n) return [];
    const words = n.split(/\s+/);
    return P.filter((p) => {
      const hay = norm([p.name.ar, p.name.en, p.desc.ar, p.desc.en, brandOf(p.brand)?.name, catOf(p.cat).ar, catOf(p.cat).en].join(" "));
      return words.every((w) => hay.includes(w));
    });
  }
  function initSearch() {
    const inp = $("#searchInput"), sug = $("#suggest"), form = $("#searchForm");
    $("#searchIc").innerHTML = icon("search");
    let sel = -1;
    const close = () => { sug.classList.remove("open"); sel = -1; };
    inp.oninput = () => {
      const res = searchProducts(inp.value).slice(0, 6);
      const cats = CATS.filter((c) => norm(c.ar + " " + c.en).includes(norm(inp.value.trim()))).slice(0, 2);
      if (!inp.value.trim() || (!res.length && !cats.length)) return close();
      sug.innerHTML = cats.map((c) => `<a role="option" href="#/c/${c.id}" class="s-cat">${paperIcon(c.icon, c.color)}<span>${esc(L(c))}</span></a>`).join("") +
        res.map((p) => `<a role="option" href="#/p/${p.id}">${thumb(p)}<span><b>${esc(L(p.name))}</b><small>${usd(p) != null ? fmtUSD(usd(p)) : t("priceOnRequest")}</small></span></a>`).join("");
      sug.classList.add("open");
    };
    inp.onkeydown = (e) => {
      const items = $$("a", sug);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items.forEach((a, i) => a.classList.toggle("act", i === sel)); }
      if (e.key === "Escape") close();
      if (e.key === "Enter" && sel > -1 && items[sel]) { e.preventDefault(); location.hash = items[sel].getAttribute("href"); close(); inp.blur(); }
    };
    form.onsubmit = (e) => { e.preventDefault(); if (inp.value.trim()) { location.hash = "#/search/" + encodeURIComponent(inp.value.trim()); close(); inp.blur(); } };
    sug.onclick = () => { close(); inp.value = ""; };
    document.addEventListener("click", (e) => { if (!form.contains(e.target)) close(); });
  }

  /* ---------------- chrome: header, footer, drawer, tabbar ---------------- */
  function renderChrome() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $(".skip").textContent = lang === "ar" ? "تخطي إلى المحتوى" : "Skip to content";
    $("#promo").innerHTML = `<div class="promo-track"><span>${t("promo")}</span><span aria-hidden="true">${t("promo")}</span><span aria-hidden="true">${t("promo")}</span></div>`;
    $("#mainNav").innerHTML = [["#/", t("home")], ["#/shop", t("shop")], ["#/offers", t("offers")], ["#/c/scooters", t("scooters")], ["#/service/wholesale", t("wholesale")], ["#/branches", t("branches")]]
      .map(([h, l]) => `<a href="${h}">${l}</a>`).join("") +
      `<div class="mega-wrap"><button class="mega-btn" type="button">${icon("grid")} ${lang === "ar" ? "الأقسام" : "Departments"}</button><div class="mega">${CATS.map((c) => `<a href="#/c/${c.id}" style="--c:${c.color}">${paperIcon(c.icon, c.color)}<span><b>${esc(L(c))}</b><small>${esc(L(c.tag))}</small></span></a>`).join("")}</div></div>`;
    $("#searchInput").placeholder = t("search");
    $("#langBtn").innerHTML = `${icon("globe")}<span>${t("lang")}</span>`;
    $("#wishBtn").innerHTML = `${icon("heart")}<span class="count" id="wishCount"></span>`;
    $("#cartBtn").innerHTML = `${icon("cart")}<span class="count" id="cartCount"></span>`;
    $("#tabbar").innerHTML = `<a href="#/">${icon("home")}<span>${t("home")}</span></a><a href="#/shop">${icon("grid")}<span>${t("shop")}</span></a>
      <button type="button" id="tabSearch">${icon("search")}<span>${lang === "ar" ? "بحث" : "Search"}</span></button>
      <a href="#/wishlist">${icon("heart")}<span>${t("wishlist")}</span></a><button type="button" id="tabCartBtn">${icon("cart")}<span>${t("cart")}</span><i class="count" id="tabCart"></i></button>`;
    $("#footer").innerHTML = `<div class="wrap foot-grid">
      <div class="foot-brand"><a class="brand" href="#/"><img src="assets/img/logo-mark.png" alt="" width="44" height="44"><span class="brand-word">it’s Apple</span></a><p>${t("footerAbout")}</p>
        <div class="socials"><a href="${S.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon("insta")}</a><a href="${waLink(lang === "ar" ? "مرحبا It's Apple" : "Hi It's Apple")}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("wa")}</a><a href="${S.maps}" target="_blank" rel="noopener" aria-label="Map">${icon("pin")}</a></div></div>
      <div><h4>${lang === "ar" ? "الأقسام" : "Departments"}</h4>${CATS.map((c) => `<a href="#/c/${c.id}">${esc(L(c))}</a>`).join("")}</div>
      <div><h4>${t("quick")}</h4><a href="#/offers">${t("offers")}</a><a href="#/scooter-finder">${t("finder")}</a>${SERV.map((s) => `<a href="#/service/${s.id}">${esc(L(s))}</a>`).join("")}<a href="#/about">${t("about")}</a></div>
      <div><h4>${t("contact")}</h4>${S.branches.map((b) => `<a href="#/branches">${icon("pin")} ${esc(L(b))}</a>`).join("")}<a href="${waLink("")}" target="_blank" rel="noopener" dir="ltr">${icon("wa")} ${S.phoneDisplay}</a></div>
    </div><div class="wrap foot-bottom"><span>© 2026 It’s Apple — ${t("rights")}</span><span class="demo">${t("demo")}</span></div>`;
    updateCounts();
  }

  function renderDrawer() {
    const d = $("#drawer");
    d.innerHTML = `<div class="drawer-head"><h2>${t("cart")} <small>${cartCount() || ""}</small></h2><button class="icon-btn" id="drawerX" aria-label="close">${icon("close")}</button></div>
      ${cart.length ? `<div class="lines">${cart.map((l, i) => lineHTML(l, i, true)).join("")}</div><div class="drawer-foot">${totalsHTML()}<a class="btn btn-primary block" href="#/checkout">${t("checkout")}</a><a class="btn btn-ghost block" href="#/cart">${t("cart")}</a></div>`
        : `<div class="empty small"><div class="empty-art">${paperArt("powerbank")}</div><h3>${t("emptyCart")}</h3><a class="btn btn-primary" href="#/shop">${t("continueShopping")}</a></div>`}`;
    $("#drawerX").onclick = closeDrawer;
    bindLines(d, renderDrawer);
    $$("a", d).forEach((a) => a.addEventListener("click", closeDrawer));
  }
  function openDrawer() { renderDrawer(); $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); $("#scrim").hidden = false; requestAnimationFrame(() => $("#scrim").classList.add("on")); document.body.classList.add("lock"); setTimeout(() => $("#drawerX")?.focus(), 50); }
  function closeDrawer() { $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); $("#scrim").classList.remove("on"); setTimeout(() => $("#scrim").hidden = true, 250); document.body.classList.remove("lock"); }

  /* ---------------- reveal on scroll ---------------- */
  let io;
  function reveal() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { $$(".reveal").forEach((e) => e.classList.add("in")); return; }
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.in)").forEach((e) => io.observe(e));
  }

  /* ---------------- router ---------------- */
  const routes = [
    [/^#?\/?$/, () => V.home()], [/^#\/shop$/, () => V.shop()], [/^#\/c\/([\w-]+)$/, (m) => V.cat(m[1])], [/^#\/b\/([\w-]+)$/, (m) => V.brand(m[1])],
    [/^#\/p\/([\w-]+)$/, (m) => V.product(m[1])], [/^#\/offers$/, () => V.offers()], [/^#\/cart$/, () => V.cart()], [/^#\/checkout$/, () => V.checkout()],
    [/^#\/done$/, () => V.done()], [/^#\/wishlist$/, () => V.wishlist()], [/^#\/search\/(.+)$/, (m) => V.search(m[1])], [/^#\/service\/([\w-]+)$/, (m) => V.service(m[1])],
    [/^#\/branches$/, () => V.branches()], [/^#\/about$/, () => V.about()], [/^#\/scooter-finder$/, () => V.finder()]
  ];
  function route() {
    const h = location.hash || "#/";
    if (destroyHero) { destroyHero(); destroyHero = null; }
    if ($("#drawer").classList.contains("open")) closeDrawer();
    document.body.classList.remove("search-open");
    let out = null, after = null, title = "";
    for (const [re, fn] of routes) { const m = h.match(re); if (m) { out = fn(m); break; } }
    if (!out) out = V.nf();
    if (typeof out === "object") { after = out.after; title = out.title || ""; out = out.html; }
    if (h === "#/" || h === "" || h === "#") after = V.home.after;
    const app = $("#app");
    $("#buyBar")?.remove();
    app.classList.remove("page-in"); void app.offsetWidth;
    app.innerHTML = out; app.classList.add("page-in");
    document.title = (title ? title + " — " : "") + (lang === "ar" ? "It's Apple — متجر الإلكترونيات في دمشق" : "It's Apple — Electronics store in Damascus");
    window.scrollTo(0, 0);
    if (after) after();
    reveal();
    $$("#mainNav > a, #tabbar a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === h || (h.startsWith("#/c/") && a.getAttribute("href") === "#/shop" && a.closest("#tabbar"))));
    document.body.classList.toggle("is-home", h === "#/" || h === "" || h === "#");
  }

  /* ---------------- global events ---------------- */
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { e.preventDefault(); addToCart(add.dataset.add); add.classList.add("done"); setTimeout(() => add.classList.remove("done"), 900); return; }
    const w = e.target.closest("[data-wish]");
    if (w) { e.preventDefault(); toggleWish(w.dataset.wish); return; }
    if (e.target.closest("#cartBtn") || e.target.closest("#tabCartBtn")) { openDrawer(); return; }
    if (e.target.closest("#tabSearch")) { document.body.classList.add("search-open"); $("#searchInput").focus(); return; }
    if (e.target.closest("#langBtn")) { lang = lang === "ar" ? "en" : "ar"; store.set("lang", lang); renderChrome(); route(); return; }
    if (e.target.closest(".mega-btn")) { e.target.closest(".mega-wrap").classList.toggle("open"); return; }
    if (!e.target.closest(".mega-wrap")) $$(".mega-wrap").forEach((m) => m.classList.remove("open"));
    if (e.target.closest(".mega a")) $$(".mega-wrap").forEach((m) => m.classList.remove("open"));
  });
  $("#scrim").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDrawer(); document.body.classList.remove("search-open"); } });
  $("#searchInput").addEventListener("blur", () => setTimeout(() => document.body.classList.remove("search-open"), 200));
  let lastY = 0;
  addEventListener("scroll", () => { const y = scrollY; $("#header").classList.toggle("scrolled", y > 10); $("#header").classList.toggle("hide", y > lastY && y > 400 && !document.body.classList.contains("is-home")); lastY = y; }, { passive: true });
  addEventListener("hashchange", route);
  addEventListener("storage", () => { cart = store.get("cart", []); wish = store.get("wish", []); updateCounts(); });

  renderChrome(); initSearch(); route();
})();

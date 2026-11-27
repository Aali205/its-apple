/* ==========================================================================
   It's Apple — store data
   Everything the shop owner may want to change lives in this one file.
   Source of products, prices and photos: the store's public Instagram
   (@its_apple_110) — posts and story highlights, Nov 2026.
   Items with price: null are listed by the store but no price was published:
   the site shows "Price on request" and the order goes to WhatsApp.
   ========================================================================== */

window.STORE = {
  name: "It's Apple",
  instagram: "https://www.instagram.com/its_apple_110/",
  // Public number the store posts on Instagram (wholesale). Confirm before going live.
  whatsapp: "963931483877",
  phoneDisplay: "0931 483 877",
  maps: "https://maps.app.goo.gl/eQ5DEawT8fSbauBa9",
  // The store's own posts show $25 = 3,500 SYP (new lira) → 140 SYP per USD.
  sypRate: 140,
  branches: [
    { ar: "الفرع ١ — دمشق، الشعلان، حبوبي تالت، مقابل مطعم باكيت", en: "Branch 1 — Damascus, Shaalan, Hboubi 3rd St., opposite Paket restaurant" },
    { ar: "الفرع ٢ — الشعلان، حبوبي تالت، مقابل مكتبة الفنون الجميلة", en: "Branch 2 — Shaalan, Hboubi 3rd St., opposite the Fine Arts bookshop" }
  ]
};

/* ---------- Categories (colour = one of the logo's paper colours) ---------- */
window.CATEGORIES = [
  { id: "scooters", short: { ar: "سكوترات", en: "Scooters" }, icon: "scooter", color: "#F7882F", ar: "سكوترات كهربائية", en: "E‑Scooters",
    tag: { ar: "تنقّل ذكي بسرعات حتى 45 كم/سا", en: "Smart rides up to 45 km/h" } },
  { id: "audio", short: { ar: "سماعات", en: "Audio" }, icon: "headphones", color: "#6C73D6", ar: "سماعات وصوتيات", en: "Audio",
    tag: { ar: "Soundcore · JBL · Harman Kardon", en: "Soundcore · JBL · Harman Kardon" } },
  { id: "power", short: { ar: "شواحن", en: "Power" }, icon: "powerbank", color: "#EE6AB0", ar: "شواحن وباور بانك", en: "Power & Charging",
    tag: { ar: "Anker · Green Lion · محطات طاقة", en: "Anker · Green Lion · power stations" } },
  { id: "accessories", short: { ar: "إكسسوارات", en: "Accessories" }, icon: "case", color: "#9B5BC8", ar: "كفرات وإكسسوارات", en: "Cases & Accessories",
    tag: { ar: "كفرات آيفون · سيور ساعات · هاردات", en: "iPhone cases · watch straps · SSDs" } },
  { id: "bags", short: { ar: "حقائب", en: "Bags" }, icon: "bag", color: "#4E52C0", ar: "حقائب", en: "Bags",
    tag: { ar: "Green Lion · Levelo", en: "Green Lion · Levelo" } },
  { id: "home", short: { ar: "منزل ذكي", en: "Home" }, icon: "robot", color: "#F7882F", ar: "منزل ذكي وعناية", en: "Smart Home & Care",
    tag: { ar: "روبوتات تنظيف · ممسحات · عناية بالشعر", en: "Robot vacuums · mops · hair care" } },
  { id: "creators", short: { ar: "تصوير", en: "Creators" }, icon: "mic", color: "#EE6AB0", ar: "تصوير وصناعة محتوى", en: "Creators",
    tag: { ar: "مايكات DJI · Boya · HollyLand", en: "DJI · Boya · HollyLand mics" } }
];

/* ---------- Brands ---------- */
window.BRANDS = [
  { id: "anker", name: "Anker / Soundcore" }, { id: "greenlion", name: "Green Lion" },
  { id: "levelo", name: "Levelo" }, { id: "xiaomi", name: "Xiaomi" }, { id: "jbl", name: "JBL" },
  { id: "harman", name: "Harman Kardon" }, { id: "dji", name: "DJI" }, { id: "boya", name: "Boya" },
  { id: "hollyland", name: "HollyLand" }, { id: "onvo", name: "Onvo" }, { id: "rohan", name: "Rohan Wings" },
  { id: "lito", name: "LITO" }, { id: "acase", name: "A‑Case" }, { id: "yesido", name: "Yesido" }
];

/* ---------- Products ----------
   price: USD (null = on request) · syp: price set in SYP by the store
   img: photo from the store's Instagram · illus: paper illustration when no photo
   variants: colour options, each may swap the photo
*/
const I = "assets/img/";
window.PRODUCTS = [
  /* ===== Scooters (Scooter & Onvo highlights) ===== */
  { id: "rohan-gmax2", cat: "scooters", brand: "rohan", price: 355, img: I + "scooter-rohan-gmax2.webp",
    name: { ar: "سكوتر Rohan Wings G‑MAX 2", en: "Rohan Wings G‑MAX 2 Scooter" },
    desc: { ar: "سكوتر مدينة خفيف للمشاوير اليومية، محرك 400 واط ومدى حتى 27 كم بالشحنة.", en: "Light city scooter for daily trips: 400 W motor and up to 27 km per charge." },
    specs: [["speed", "35 km/h"], ["motor", "400 W"], ["range", "23 – 27 km"], ["load", "140 kg"]], badges: ["new"] },
  { id: "rohan-g3", cat: "scooters", brand: "rohan", price: 430, img: I + "scooter-rohan-g3.webp",
    name: { ar: "سكوتر Rohan Wings G3", en: "Rohan Wings G3 Scooter" },
    desc: { ar: "عجلات عريضة وتعليق أمامي وخلفي ومحرك 800 واط — ثبات أكبر على طرقات الشام.", en: "Wide tyres, front & rear suspension and an 800 W motor — steadier on city streets." },
    specs: [["speed", "42 km/h"], ["motor", "800 W"], ["range", "25 – 27 km"], ["load", "140 kg"]] },
  { id: "rohan-s4b", cat: "scooters", brand: "rohan", price: 520, img: I + "scooter-rohan-s4b.webp",
    name: { ar: "سكوتر Rohan Wings S4B", en: "Rohan Wings S4B Scooter" },
    desc: { ar: "الوحش: محرك 2000 واط مع مقعد وحمولة حتى 180 كغ، للطلعات والمسافات.", en: "The beast: 2000 W motor, seat included and up to 180 kg load for hills and longer rides." },
    specs: [["speed", "42 km/h"], ["motor", "2000 W"], ["range", "25 – 27 km"], ["load", "180 kg"]], badges: ["hot"] },
  { id: "onvo-mx01", cat: "scooters", brand: "onvo", price: 580, img: I + "scooter-onvo-mx01.webp",
    name: { ar: "سكوتر ONVO MX‑01", en: "ONVO MX‑01 Scooter" },
    desc: { ar: "بطارية 48 فولت 13 أمبير، مقاومة للماء، إطارات أوف‑رود وشحن 7–8 ساعات.", en: "48 V 13 Ah battery, water resistant, off‑road tyres, 7–8 h charge." },
    specs: [["speed", "35 – 40 km/h"], ["motor", "800 W"], ["battery", "48V 13Ah"], ["load", "150 kg"], ["charge", "7 – 8 h"], ["water", "✓"]] },

  /* ===== Audio (Anker / Soundcore catalogue story) ===== */
  { id: "sc-liberty5promax", cat: "audio", brand: "anker", price: 279.5, img: I + "sc-liberty5promax.webp",
    name: { ar: "Soundcore Liberty 5 Pro Max", en: "Soundcore Liberty 5 Pro Max" },
    desc: { ar: "سماعة لاسلكية بعزل ضجيج ANC وعلبة بشاشة، تسجيل وترجمة بالذكاء الاصطناعي.", en: "Wireless earbuds with ANC, touchscreen case, recording and AI translation." },
    specs: [["anc", "✓"], ["case", "Smart screen"], ["ai", "Recording + translation"]], badges: ["new"] },
  { id: "sc-liberty5pro", cat: "audio", brand: "anker", price: 258.5, img: I + "sc-liberty5pro.webp",
    name: { ar: "Soundcore Liberty 5 Pro", en: "Soundcore Liberty 5 Pro" },
    desc: { ar: "عزل ضجيج ANC قوي، علبة بشاشة وصوت Dolby Atmos.", en: "Strong ANC, screen case and Dolby Atmos sound." },
    specs: [["anc", "✓"], ["case", "Smart screen"], ["sound", "Dolby Atmos"]] },
  { id: "sc-libertybuds", cat: "audio", brand: "anker", price: 124, img: I + "sc-libertybuds.webp",
    name: { ar: "Soundcore Liberty Buds", en: "Soundcore Liberty Buds" },
    desc: { ar: "تصميم نصف داخلي مريح، عزل ضجيج تكيفي وصوت LDAC عالي الدقة.", en: "Comfortable semi in‑ear fit, adaptive noise cancelling, hi‑res LDAC." },
    specs: [["anc", "Adaptive"], ["sound", "LDAC"]] },
  { id: "sc-liberty4nc", cat: "audio", brand: "anker", price: 62, img: I + "sc-liberty4nc.webp",
    name: { ar: "Soundcore Liberty 4 NC", en: "Soundcore Liberty 4 NC" },
    desc: { ar: "عزل ضجيج حتى 98.5% وصوت LDAC — أفضل قيمة مقابل السعر.", en: "Up to 98.5% noise reduction with LDAC — best value for money." },
    specs: [["anc", "98.5%"], ["sound", "LDAC"]], badges: ["hot"] },
  { id: "sc-p41i", cat: "audio", brand: "anker", price: 62, img: I + "sc-p41i.webp",
    name: { ar: "Soundcore P41i", en: "Soundcore P41i" },
    desc: { ar: "عزل ضجيج، وعلبتها بتشحن موبايلك وبتصير ستاند للفيديو.", en: "ANC earbuds whose case charges your phone and doubles as a stand." },
    specs: [["anc", "✓"], ["case", "Power bank + stand"]] },
  { id: "sc-r60i", cat: "audio", brand: "anker", price: 36.5, img: I + "sc-r60i.webp",
    name: { ar: "Soundcore R60i NC", en: "Soundcore R60i NC" },
    desc: { ar: "عزل ضجيج تكيفي وترجمة بالذكاء الاصطناعي بسعر اقتصادي.", en: "Adaptive ANC and AI translation at an entry price." },
    specs: [["anc", "Adaptive"], ["ai", "Translation"]] },
  { id: "sc-r50i", cat: "audio", brand: "anker", price: 31, img: I + "sc-r50i.webp",
    name: { ar: "Soundcore R50i NC", en: "Soundcore R50i NC" },
    desc: { ar: "سماعة لاسلكية بعزل ضجيج، وعلبتها بتصير ستاند للموبايل.", en: "Wireless ANC earbuds whose case doubles as a phone stand." },
    specs: [["anc", "✓"], ["case", { ar: "ستاند للموبايل", en: "Phone stand" }]] },
  { id: "jbl-flip-essential2", cat: "audio", brand: "jbl", price: null, img: I + "jbl-flip-essential2.webp",
    name: { ar: "سبيكر JBL Flip Essential 2", en: "JBL Flip Essential 2 speaker" },
    desc: { ar: "سبيكر بلوتوث محمول بصوت JBL القوي — ضمن عروض الجمعة البيضاء على JBL.", en: "Portable Bluetooth speaker with signature JBL sound — part of the White Friday JBL deals." },
    specs: [["type", { ar: "سبيكر بلوتوث", en: "Bluetooth speaker" }], ["stock", "Ask on WhatsApp"]], badges: ["offer"] },
  { id: "jbl-wave200", cat: "audio", brand: "jbl", price: null, img: I + "jbl-wave200.webp",
    name: { ar: "سماعات JBL Wave 200TWS", en: "JBL Wave 200TWS earbuds" },
    desc: { ar: "سماعات لاسلكية خفيفة بصوت JBL Deep Bass.", en: "Light true‑wireless earbuds with JBL Deep Bass sound." },
    specs: [["type", { ar: "لاسلكية بالكامل", en: "True wireless" }], ["stock", "Ask on WhatsApp"]], badges: ["offer"] },
  { id: "jbl-tune", cat: "audio", brand: "jbl", price: null, img: I + "jbl-tune-headphones.webp",
    name: { ar: "سماعات رأس JBL Tune", en: "JBL Tune headphones" },
    desc: { ar: "سماعات رأس لاسلكية مريحة للشغل والدراسة. اسأل عن الألوان المتوفرة.", en: "Comfortable wireless over‑ear headphones for work and study. Ask about colours in stock." },
    specs: [["type", { ar: "سماعة رأس لاسلكية", en: "Over‑ear wireless" }], ["stock", "Ask on WhatsApp"]], badges: ["offer"] },
  { id: "harman-collection", cat: "audio", brand: "harman", price: null, illus: "speaker2",
    name: { ar: "سبيكرات Harman Kardon", en: "Harman Kardon speakers" },
    desc: { ar: "صوت فخم وتصميم أنيق للبيت والمكتب.", en: "Premium sound and design for home and office." },
    specs: [["stock", "Ask on WhatsApp"]] },

  /* ===== Power (Anker highlight + posts) ===== */
  { id: "anker-chargers", cat: "power", brand: "anker", price: null, illus: "charger",
    name: { ar: "شواحن Anker السريعة", en: "Anker fast chargers" },
    desc: { ar: "شحن أسرع وأمان أعلى — رؤوس GaN وكابلات أصلية.", en: "Faster, safer charging — GaN wall chargers and original cables." },
    specs: [["stock", "Ask on WhatsApp"]], badges: ["offer"] },
  { id: "anker-powerbanks", cat: "power", brand: "anker", price: null, illus: "powerbank",
    name: { ar: "باور بانك Anker", en: "Anker power banks" },
    desc: { ar: "طاقة ما بتخلص وسرعة شحن بتفرق معك بكل لحظة.", en: "Power that lasts and charging speed you feel every day." },
    specs: [["stock", "Ask on WhatsApp"]] },
  { id: "anker-station", cat: "power", brand: "anker", price: null, illus: "station",
    name: { ar: "محطات طاقة Anker Power Station", en: "Anker Power Stations" },
    desc: { ar: "كهربا للبيت والرحلات وقت انقطاع التيار.", en: "Backup power for home and trips during outages." },
    specs: [["stock", "Ask on WhatsApp"]] },
  { id: "greenlion-power", cat: "power", brand: "greenlion", price: null, illus: "powerbank2",
    name: { ar: "باور بانك وشواحن Green Lion", en: "Green Lion power banks & chargers" },
    desc: { ar: "بضاعة Green Lion الأصلية بأسعار جملة ومفرق.", en: "Original Green Lion stock at wholesale and retail prices." },
    specs: [["stock", "Ask on WhatsApp"]] },

  /* ===== Accessories ===== */
  { id: "iphone-leather-case", cat: "accessories", brand: "lito", price: null, illus: "case",
    name: { ar: "كفر جلد لأجهزة آيفون", en: "Leather case for iPhone" },
    desc: { ar: "متوفر لـ 17 Pro Max · 17 Pro · 17 · 17 Air · 16 Pro Max · 16 Pro · 16 · 15 Pro Max · 15 Pro · 15", en: "Available for 17 Pro Max · 17 Pro · 17 · 17 Air · 16 Pro Max · 16 Pro · 16 · 15 Pro Max · 15 Pro · 15" },
    specs: [["fit", "iPhone 15 → 17"]] },
  { id: "iphone-convert-case", cat: "accessories", brand: "lito", price: null, illus: "case2",
    name: { ar: "كفر التحويل لآيفون", en: "iPhone conversion case" },
    desc: { ar: "خلّي جهازك يطلع بشكل الموديل الأحدث. متوفر لـ 17 Pro Max · 16 Pro Max · 15 Pro Max · 14 Pro Max · 13 Pro Max · 13 Pro", en: "Give your iPhone the newest look. For 17 Pro Max · 16 Pro Max · 15 Pro Max · 14 Pro Max · 13 Pro Max · 13 Pro" },
    specs: [["fit", "iPhone 13 Pro → 17 Pro Max"]], badges: ["hot"] },
  { id: "acase-straps", cat: "accessories", brand: "acase", syp: 4000, img: I + "acase-watch-straps.webp",
    name: { ar: "سيور ساعة A‑Case", en: "A‑Case watch straps" },
    desc: { ar: "تشكيلة كساتك جديدة لساعة آبل: جلد، سيليكون ومغناطيسية. الأسعار من 4,000 حتى 5,300 ل.س.", en: "New Apple Watch strap range: leather, silicone and magnetic. 4,000 – 5,300 SYP." },
    specs: [["range", "4,000 – 5,300 SYP"]], from: true, badges: ["new"] },
  { id: "ssd-mobile", cat: "accessories", brand: "lito", price: null, illus: "ssd",
    name: { ar: "هارد خارجي SSD للموبايل", en: "Mobile external SSD" },
    desc: { ar: "عرض خاص ولفترة محدودة: أقوى هارد خارجي SSD للموبايل لتصوير وتخزين بلا حدود.", en: "Limited offer: a fast external SSD for your phone — shoot and store without limits." },
    specs: [["stock", "Ask on WhatsApp"]], badges: ["offer"] },
  { id: "lito-range", cat: "accessories", brand: "lito", price: null, illus: "cable",
    name: { ar: "منتجات LITO الأصلية", en: "Original LITO accessories" },
    desc: { ar: "أضخم تشكيلة من بضاعة LITO الأصلية: كابلات، شواحن وإكسسوارات — جملة ومفرق.", en: "The biggest range of original LITO: cables, chargers and accessories — wholesale & retail." },
    specs: [["stock", "Ask on WhatsApp"]] },

  /* ===== Bags (carousel post 25 Jul 2026) ===== */
  { id: "gl-monarch", cat: "bags", brand: "greenlion", price: 21, img: I + "gl-monarch-clutch.webp",
    name: { ar: "حقيبة Green Lion Monarch Clutch", en: "Green Lion Monarch Clutch Bag" },
    desc: { ar: "جلد PU، تصميم مريح وعدة جيوب.", en: "PU leather, ergonomic design, multiple compartments." },
    specs: [["material", "PU leather"]] },
  { id: "gl-travel-pouch", cat: "bags", brand: "greenlion", price: 15, img: I + "gl-travel-pouch-black.webp",
    name: { ar: "حقيبة Green Lion Travel Pouch", en: "Green Lion Travel Pouch" },
    desc: { ar: "حقيبة سفر صغيرة للشواحن والكابلات.", en: "Compact travel pouch for chargers and cables." },
    variants: [{ ar: "أسود", en: "Black", hex: "#1d1f24", img: I + "gl-travel-pouch-black.webp" }, { ar: "زيتي", en: "Olive", hex: "#2f3a30", img: I + "gl-travel-pouch-green.webp" }] },
  { id: "gl-elegant-pouch", cat: "bags", brand: "greenlion", price: 15, img: I + "gl-elegant-pouch.webp",
    name: { ar: "حقيبة Green Lion Elegant Pouch", en: "Green Lion Elegant Pouch" },
    desc: { ar: "حقيبة أنيقة بمقبض جانبي للسفر.", en: "Elegant travel pouch with side handle." }, specs: [["color", "Navy"]] },
  { id: "gl-olivar", cat: "bags", brand: "greenlion", price: 21, img: I + "gl-olivar-pouch.webp",
    name: { ar: "حقيبة Green Lion Olivar", en: "Green Lion Olivar Travel Pouch" },
    desc: { ar: "قماش 840D مقاوم، ثلاث مساحات تخزين وحزام قابل للتعديل.", en: "840D polyester, triple storage and adjustable strap." },
    specs: [["material", "840D polyester"]] },
  { id: "gl-airo", cat: "bags", brand: "greenlion", price: 21, img: I + "gl-airo-crossbody.webp",
    name: { ar: "حقيبة كتف Green Lion Airo", en: "Green Lion Airo Crossbody Bag" },
    desc: { ar: "جلد PU مقاوم للماء، حزام قابل للتعديل وعدة جيوب.", en: "Water‑resistant PU leather, adjustable strap, multiple compartments." },
    specs: [["material", "PU leather"], ["water", "✓"]] },
  { id: "gl-valencia", cat: "bags", brand: "greenlion", price: 31, img: I + "gl-valencia-black.webp",
    name: { ar: "حقيبة Green Lion Valencia", en: "Green Lion Valencia Bag" },
    desc: { ar: "جلد PU بطبقتين مستقلتين — أناقة بالسفر والشغل.", en: "Two independent compartments in PU leather — for travel and work." },
    variants: [{ ar: "أسود", en: "Black", hex: "#141414", img: I + "gl-valencia-black.webp" }, { ar: "بني", en: "Brown", hex: "#5a3b2c", img: I + "gl-valencia-brown.webp" }] },
  { id: "levelo-oslo", cat: "bags", brand: "levelo", price: 22, img: I + "levelo-oslo.webp",
    name: { ar: "حقيبة Levelo Oslo", en: "Levelo Oslo Organizer Pouch" },
    desc: { ar: "حقيبة تنظيم وأدوات شخصية بتصميم بسيط ومساحة كبيرة.", en: "Toiletry & organizer pouch — minimal design, maximum storage." } },
  { id: "levelo-pochette", cat: "bags", brand: "levelo", price: 19, img: I + "levelo-pochette.webp",
    name: { ar: "حقيبة Levelo Pochette", en: "Levelo Pochette" },
    desc: { ar: "جلد PU منقوش، منظم أنيق للأغراض الصغيرة.", en: "Patterned PU organizer pouch." } },
  { id: "levelo-poche", cat: "bags", brand: "levelo", price: 25, img: I + "levelo-poche.webp",
    name: { ar: "حقيبة Levelo Poche", en: "Levelo Poche" },
    desc: { ar: "حقيبة بشعار Levelo المميز وتشطيب فاخر.", en: "Pouch with Levelo signature logo and premium finish." } },
  { id: "backpacks", cat: "bags", brand: "levelo", price: null, img: I + "bags-backpacks.webp",
    name: { ar: "شنط ظهر ولابتوب", en: "Backpacks & laptop bags" },
    desc: { ar: "شنط ظهر عملية للجامعة والشغل من Levelo و Green Lion.", en: "Practical backpacks for uni and work from Levelo & Green Lion." },
    specs: [["stock", "Ask on WhatsApp"]] },

  /* ===== Smart home & care ===== */
  { id: "xiaomi-x20pro", cat: "home", brand: "xiaomi", price: 490, img: I + "xiaomi-robot-x20pro.webp",
    name: { ar: "روبوت تنظيف Xiaomi X20 Pro", en: "Xiaomi Robot Vacuum X20 Pro" },
    desc: { ar: "عرض اليوم! روبوت كنس ومسح مع محطة تفريغ ذاتي.", en: "Deal of the day! Vacuum & mop robot with self‑emptying station." },
    specs: [["type", "Vacuum + mop"], ["station", "Self‑emptying"]], badges: ["offer"] },
  { id: "gl-hydro-mop", cat: "home", brand: "greenlion", price: 95, img: I + "gl-hydro-mop.webp",
    name: { ar: "ممسحة Green Lion Hydro Mop 3X", en: "Green Lion Hydro Mop 3X" },
    desc: { ar: "ممسحة أرض برأسين دوارين، 3 سرعات وخزان 550 مل.", en: "Rotary mop with twin spinning heads, 3 gears and a 550 ml tank." },
    specs: [["power", "1300 W"], ["tank", "550 ml"], ["motor", "12,500 RPM"], ["gears", "3"]] },
  { id: "gl-auto-curler", cat: "home", brand: "greenlion", price: 25, img: I + "gl-hair-curler-comb.webp",
    name: { ar: "مكواة تجعيد Green Lion Auto Curling", en: "Green Lion Auto Curler" },
    desc: { ar: "تجعيد تلقائي، 3 درجات حرارة وإطفاء ذاتي. سعر العرض.", en: "Automatic curling, 3 heat levels and auto shut‑off. Offer price." },
    specs: [["heat", "3 levels"], ["safety", "Auto shut‑off"]], badges: ["offer"] },
  { id: "gl-hair-comb", cat: "home", brand: "greenlion", price: 31, img: I + "gl-hair-curler-comb.webp",
    name: { ar: "مشط حراري Green Lion Infrared", en: "Green Lion Infrared Hair Comb" },
    desc: { ar: "تسخين بالأشعة تحت الحمراء حتى 200° وقوة 50 واط. سعر العرض.", en: "Infrared heating up to 200°C, 50 W. Offer price." },
    specs: [["heat", "200°C"], ["power", "50 W"]], badges: ["offer"] },
  { id: "massage-guns", cat: "home", brand: "yesido", price: null, illus: "massager",
    name: { ar: "فرود مساج Green Lion و Yesido", en: "Massage guns — Green Lion & Yesido" },
    desc: { ar: "تشكيلة فرود مساج للراس والرقبة والجسم.", en: "Massage guns for head, neck and body." },
    specs: [["stock", "Ask on WhatsApp"]] },

  /* ===== Creators ===== */
  { id: "dji-mics", cat: "creators", brand: "dji", price: null, illus: "mic",
    name: { ar: "مايكات DJI اللاسلكية", en: "DJI wireless mics" },
    desc: { ar: "مايكات احترافية لصنّاع المحتوى — عروض خيالية.", en: "Pro wireless mics for creators — amazing offers." },
    specs: [["stock", "Ask on WhatsApp"]], badges: ["offer"] },
  { id: "hollyland-mics", cat: "creators", brand: "hollyland", price: null, illus: "mic2",
    name: { ar: "مايكات HollyLand", en: "HollyLand mics" },
    desc: { ar: "صوت نقي للريلز والبودكاست.", en: "Clean audio for reels and podcasts." },
    specs: [["stock", "Ask on WhatsApp"]] },
  { id: "boya-mics", cat: "creators", brand: "boya", price: null, img: I + "boya-mics.webp",
    name: { ar: "مايكات Boya اللاسلكية — Omic‑D و BY‑V1 و BY‑V2", en: "Boya wireless mics — Omic‑D, BY‑V1, BY‑V2" },
    desc: { ar: "مايكات لاسلكية صغيرة 2.4GHz بقناة أو قناتين، للموبايل والكاميرا بسعر مناسب.", en: "Ultra‑compact 2.4 GHz wireless mics, single or dual channel, for phone and camera." },
    specs: [["type", { ar: "لاسلكي 2.4GHz", en: "2.4 GHz wireless" }], ["stock", "Ask on WhatsApp"]] },
  { id: "dji-osmo-mobile7", cat: "creators", brand: "dji", price: null, img: I + "dji-osmo-mobile7.webp",
    name: { ar: "جيمبال DJI Osmo Mobile 7", en: "DJI Osmo Mobile 7 gimbal" },
    desc: { ar: "مثبت موبايل من DJI لفيديوهات ثابتة وسلسة — مثالي للريلز.", en: "DJI smartphone stabiliser for smooth, steady video — ideal for reels." },
    specs: [["type", { ar: "مثبت موبايل", en: "Smartphone stabiliser" }], ["stock", "Ask on WhatsApp"]], badges: ["new"] },
  { id: "dji-mic-mini-adapter", cat: "creators", brand: "dji", price: null, img: I + "dji-mic-mini-adapter.webp",
    name: { ar: "وصلة DJI Mic Mini للموبايل", en: "DJI Mic Mini phone adapter" },
    desc: { ar: "وصلة رسمية لتوصيل مستقبل DJI Mic Mini بالموبايل مباشرة.", en: "Official adapter to plug the DJI Mic Mini receiver straight into your phone." },
    specs: [["type", { ar: "وصلة موبايل", en: "Mobile phone adapter" }], ["stock", "Ask on WhatsApp"]] }
];

/* Spec labels */
window.SPEC_LABELS = {
  speed: { ar: "السرعة", en: "Top speed" }, motor: { ar: "قوة المحرك", en: "Motor" }, range: { ar: "المسافة / المدى", en: "Range" },
  load: { ar: "الحمولة", en: "Max load" }, battery: { ar: "البطارية", en: "Battery" }, charge: { ar: "مدة الشحن", en: "Charge time" },
  water: { ar: "مقاوم للماء", en: "Water resistant" }, anc: { ar: "عزل الضجيج", en: "Noise cancelling" }, case: { ar: "العلبة", en: "Case" },
  ai: { ar: "الذكاء الاصطناعي", en: "AI features" }, sound: { ar: "الصوت", en: "Sound" }, stock: { ar: "التوفر", en: "Availability" },
  fit: { ar: "متوافق مع", en: "Fits" }, material: { ar: "الخامة", en: "Material" }, color: { ar: "اللون", en: "Colour" },
  type: { ar: "النوع", en: "Type" }, station: { ar: "المحطة", en: "Station" }, power: { ar: "القوة", en: "Power" },
  tank: { ar: "الخزان", en: "Tank" }, gears: { ar: "السرعات", en: "Gears" }, heat: { ar: "الحرارة", en: "Heat" }, safety: { ar: "الأمان", en: "Safety" }
};

/* Services — every card on the home page opens its own page */
window.SERVICES = [
  { id: "delivery", icon: "truck", color: "#F7882F",
    ar: "شحن لكل المحافظات", en: "Delivery to every governorate",
    short: { ar: "من الشعلان لباب بيتك بكل سوريا", en: "From Shaalan to your door, anywhere in Syria" },
    body: { ar: ["نشحن لجميع المحافظات السورية: دمشق وريفها، حلب، حمص، حماة، اللاذقية، طرطوس، إدلب، درعا، السويداء، القنيطرة، دير الزور، الرقة والحسكة.", "داخل دمشق: توصيل سريع أو استلام مباشر من فرعينا بالشعلان.", "بعد ما تبعت طلبك على واتساب منأكد معك السعر النهائي وتكلفة الشحن وموعد الوصول."],
            en: ["We ship to all Syrian governorates: Damascus & Rif Dimashq, Aleppo, Homs, Hama, Latakia, Tartus, Idlib, Daraa, As‑Suwayda, Quneitra, Deir ez‑Zor, Raqqa and Al‑Hasakah.", "Inside Damascus: fast delivery or pick‑up from our two Shaalan branches.", "After you send your order on WhatsApp we confirm the final price, shipping cost and delivery time."] } },
  { id: "original", icon: "shield", color: "#6C73D6",
    ar: "بضاعة أصلية مضمونة", en: "Genuine products",
    short: { ar: "وكيل معتمد لماركات عالمية", en: "Authorised dealer for global brands" },
    body: { ar: ["نبيع بضاعة أصلية من Anker و Green Lion و Xiaomi و JBL و DJI و LITO وغيرها.", "كل منتج بعلبته الأصلية مع ملصق المصدر.", "عندك سؤال عن موديل أو كفالة؟ راسلنا ومنرد عليك بسرعة."],
            en: ["We sell genuine stock from Anker, Green Lion, Xiaomi, JBL, DJI, LITO and more.", "Every product comes in its original box.", "Questions about a model or warranty? Message us and we reply fast."] } },
  { id: "wholesale", icon: "boxes", color: "#EE6AB0",
    ar: "جملة ومفرق", en: "Wholesale & retail",
    short: { ar: "أسعار خاصة لأصحاب المحلات", en: "Special prices for shop owners" },
    body: { ar: ["لأصحاب المحلات وتجار الجملة في سوريا: أسعار مميزة وكميات كبيرة متوفرة.", "فيك تزور صالتنا بالشعلان لتشوف البضاعة، وتتواصل معنا للجملة حصراً على الرقم 0931483877.", "عبّي نموذج الجملة تحت ومنتواصل معك."],
            en: ["For shop owners and wholesalers across Syria: special prices and large quantities in stock.", "Visit our Shaalan showroom to see the stock, wholesale enquiries on 0931483877.", "Fill in the wholesale form below and we’ll get back to you."] } },
  { id: "pickup", icon: "store", color: "#9B5BC8",
    ar: "فرعين بالشعلان", en: "Two branches in Shaalan",
    short: { ar: "تعال شوف البضاعة بإيدك", en: "Come see the products in person" },
    body: { ar: ["الفرع ١: دمشق — الشعلان، حبوبي تالت، مقابل مطعم باكيت.", "الفرع ٢: الشعلان — حبوبي تالت، مقابل مكتبة الفنون الجميلة.", "اطلب أونلاين واستلم من الفرع بدون انتظار."],
            en: ["Branch 1: Damascus — Shaalan, Hboubi 3rd St., opposite Paket restaurant.", "Branch 2: Shaalan — Hboubi 3rd St., opposite the Fine Arts bookshop.", "Order online and pick up at the branch with no waiting."] } }
];

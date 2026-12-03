// Facts for the homepage. Source: veon/client.json and the client's own pages (menu, product pages, brands),
// checked on 2026-12-03. Nothing here is invented: no reviews, counters or certificates beyond client.json.

export const contacts = {
  phoneMain: { label: "(095) 284-50-30", href: "tel:+380952845030" },
  phoneCity: { label: "(044) 337-26-17", href: "tel:+380443372617" },
  phoneExtra: { label: "(050) 566-69-36", href: "tel:+380505666936" },
  email: "sales@medilab.com.ua",
  hours: "пн–пт 9:00–18:00",
  weekend: "сб–нд вихідний",
  street: "Куренівський пров., 17",
  city: "04073, Київ",
  route: "https://www.google.com/maps/dir/?api=1&destination=50.493010,30.475879",
  telegram: "https://t.me/medilab",
} as const;

const viberNumber = "%2B380952845030";
export const viber = (_text?: string) =>
  `viber://chat?number=${viberNumber}`;
export const whatsapp = (text?: string) =>
  `https://wa.me/380952845030${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/medilab.ukraine" },
  { name: "Instagram", href: "https://www.instagram.com/magazinmedilab" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCDJQ6aYbAmGBn9TTi2TmNhg" },
  { name: "Telegram", href: "https://t.me/medilab" },
] as const;

export interface Department {
  id: string;
  letter: string;
  name: string;
  short: string;
  signSubs: string;
  subs: string[];
}

// Subcategories: the client's catalogue menu (medilab.com.ua/uk/, 2026-12-03) and products_services in client.json.
export const departments: Department[] = [
  {
    id: "dept-medychne",
    letter: "М",
    name: "Медичне обладнання",
    short: "Медичне",
    signSubs: "Діагностика, УЗД, стерилізація",
    subs: [
      "Діагностика",
      "УЗД обладнання",
      "Терапія",
      "Хірургія",
      "Косметологія",
      "Фізіотерапія",
      "Реабілітація",
      "Стерилізація та дезінфекція",
      "Медичні меблі",
      "Навчальні симулятори",
    ],
  },
  {
    id: "dept-stomatolohiia",
    letter: "С",
    name: "Стоматологічне обладнання",
    short: "Стоматологічне",
    signSubs: "Установки, рентген, мікроскопи",
    subs: [
      "Стоматологічні установки",
      "Рентген апарати стоматологічні",
      "Стоматологічні мікроскопи",
      "Стоматологічні наконечники",
      "Скалери і фотополімерні лампи",
      "Аспіраційні системи",
      "Стерилізація",
      "Стоматологічна хірургія",
      "Стоматологічні гіпси",
      "Витратні матеріали для стоматології",
    ],
  },
  {
    id: "dept-laboratorne",
    letter: "Л",
    name: "Лабораторне обладнання",
    short: "Лабораторне",
    signSubs: "Посуд, аналізатори, пробопідготовка",
    subs: [
      "Лабораторний посуд",
      "Аналізатори",
      "Обладнання для пробопідготовки",
      "Центрифуги ELMI",
    ],
  },
  {
    id: "dept-veterynarne",
    letter: "В",
    name: "Ветеринарне обладнання",
    short: "Ветеринарне",
    signSubs: "Клініка, лабораторія, тваринництво",
    subs: [
      "Ветеринарна клініка",
      "УЗД сканери",
      "Ветеринарні рентген апарати",
      "Ветеринарна хірургія та анестезіологія",
      "Ветеринарна лабораторія",
      "Догляд за тваринами",
      "Тваринництво",
      "УЗД апарати для тваринництва",
    ],
  },
];

export interface Product {
  key: "uprobe" | "luminis" | "actto" | "selin" | "bahil" | "nagrudnyk";
  letter: string;
  dept: string;
  brand?: string;
  name: string;
  price: number;
  oldPrice?: number;
  alt: string;
}

// Products and prices from the client's homepage and product pages, checked 2026-12-03.
export const pricesCheckedAt = "3 грудня 2026";
export const products: Product[] = [
  {
    key: "uprobe",
    letter: "М",
    dept: "Медичне обладнання",
    brand: "Brightfield healthcare",
    name: "Бездротовий ультразвуковий датчик UProbe-C5L",
    price: 216600,
    oldPrice: 228650,
    alt: "Бездротовий УЗД-датчик UProbe-C5L, білий корпус із синіми торцями",
  },
  {
    key: "luminis",
    letter: "М",
    dept: "Медичне обладнання",
    brand: "Visiomed",
    name: "Дерматоскоп microDERM LUMINIS 2",
    price: 94640,
    alt: "Ручний дерматоскоп microDERM LUMINIS 2 з оптикою зверху",
  },
  {
    key: "actto",
    letter: "М",
    dept: "Медичне обладнання",
    name: "Радіохвильовий електрохірургічний апарат Actto-50RF",
    price: 81900,
    alt: "Електрохірургічний апарат Actto-50RF з педаллю, електродом і пластиною пацієнта",
  },
  {
    key: "selin",
    letter: "М",
    dept: "Медичне обладнання",
    name: "Пакувальна машинка Selin",
    price: 10500,
    alt: "Пакувальна машинка Selin з рулонами стерилізаційних пакетів",
  },
  {
    key: "bahil",
    letter: "М",
    dept: "Медичне обладнання",
    brand: "Brightfield healthcare",
    name: "Бахілонадягач",
    price: 44500,
    oldPrice: 50490,
    alt: "Автоматичний бахілонадягач у чорно-сріблястому корпусі",
  },
  {
    key: "nagrudnyk",
    letter: "С",
    dept: "Стоматологічне обладнання",
    brand: "Dentix",
    name: "Стоматологічний нагрудник (125 шт)",
    price: 185,
    oldPrice: 203,
    alt: "Стоматологічні нагрудники чотирьох кольорів: блакитний, рожевий, білий, бежевий",
  },
];

export const formatPrice = (n: number) =>
  `${n.toLocaleString("uk-UA").replace(/\s/g, " ")} грн`;

// Brands: medilab.com.ua/uk/brands/, 42 entries, 41 unique names (2026-12-03).
export const brands = [
  "A.M.I. Italia", "Apel", "AR-EL", "Asclepion", "Brera", "Brightfield healthcare", "BTL", "Can Agri",
  "Canfield", "Chison", "CIVCO", "Cristofoli", "Dentix", "DIRUI", "DOCTOR DEVICES", "Dymind", "EDAN",
  "EKOM spol. s r.o.", "Esaote", "Fengdan", "GLADENT", "Golden beauty", "GYENNO", "IMAX", "ITALECO",
  "Lifotronic", "Medispec", "Mindray", "Okuman Medikal", "OWANDY", "Progetti", "Rayto",
  "Shenzhen Bioeasy Biotechnology", "Siladent", "SILADENT Dr. Böhme & Schöps GmbH", "Sony",
  "Suntem medical", "Topdental", "Visiomed", "Welld Medical", "X-Ray",
];

export const brandGroups = (() => {
  const map = new Map<string, string[]>();
  for (const b of brands) {
    const k = b[0].toUpperCase();
    map.set(k, [...(map.get(k) ?? []), b]);
  }
  return [...map.entries()].map(([letter, items]) => ({ letter, items }));
})();

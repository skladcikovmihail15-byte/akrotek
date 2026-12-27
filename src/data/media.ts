export interface MediaSlot {
  id: string;
  url: string;
  fallbackUrl?: string;
  secondaryUrl?: string;
  gallery?: string[];
  caption: string;
  alt: string;
}

const BASE = import.meta.env.BASE_URL;
const withBase = (p: string) => (p.startsWith('/') ? `${BASE}${p.slice(1)}` : p);

const RAW_MEDIA = {
  logo: {
    id: 'logo',
    url: '/logo-akrotek.svg',
    fallbackUrl: '/logo-akrotek.png',
    caption: 'ООО «СМК «АКРОТЕК»',
    alt: 'Фирменный логотип ООО «СМК «АКРОТЕК»',
  },
  logoIcon: {
    id: 'logo-icon',
    url: '/logo-icon.png',
    caption: 'Знак АКРОТЭК',
    alt: 'Фирменный знак ООО «СМК «АКРОТЕК»',
  },
  logoVertical: {
    id: 'logo-vertical',
    url: '/logo-akrotek-vertical.svg',
    caption: 'ООО «СМК «АКРОТЕК»',
    alt: 'Вертикальный фирменный логотип ООО «СМК «АКРОТЕК»',
  },
  heroBg: {
    id: 'hero-bg',
    url: '/img/45955075.jpg',
    fallbackUrl: '/img/45954007.jpg',
    caption: 'Высотные работы АКРОТЕК',
    alt: 'Высотные и строительно-монтажные работы ООО «СМК «АКРОТЕК»',
  },
  heroMain: {
    id: 'hero-main',
    url: '/img/45954007.jpg',
    caption: 'Строительно-монтажные работы на высоте',
    alt: 'Высотные строительно-монтажные работы СМК «АКРОТЕК» на крупном объекте',
  },

  /* Фото направлений услуг (локально из akrotek.ru) */
  serviceMetal: {
    id: 'service-metal',
    url: '/img/46470307.jpg',
    caption: 'Монтаж металлоконструкций',
    alt: 'Высотный монтаж металлоконструкций со спецтехникой и методом промышленного альпинизма',
  },
  serviceFacades: {
    id: 'service-facades',
    url: '/img/45954007.jpg',
    caption: 'Монтаж фасадов и сэндвич-панелей',
    alt: 'Монтаж навесного вентилируемого фасада и сэндвич-панелей на высоте',
  },
  serviceWelding: {
    id: 'service-welding',
    url: '/img/45954161.jpg',
    caption: 'Сварочные работы на высоте',
    alt: 'Ответственные сварочные работы на высоте силами аттестованных сварщиков',
  },
  serviceEngineering: {
    id: 'service-engineering',
    url: '/img/46564607.jpg',
    caption: 'Монтаж инженерных систем',
    alt: 'Высотный монтаж воздуховодов вентиляции, кабельных трасс и систем безопасности',
  },
  serviceEquipment: {
    id: 'service-equipment',
    url: '/img/45954483.jpg',
    caption: 'Монтаж технологического оборудования',
    alt: 'Такелаж, подъём и установка промышленного и технологического оборудования',
  },
  serviceAkz: {
    id: 'service-akz',
    url: '/img/46006395.jpg',
    caption: 'АКЗ, огнезащита и покраска',
    alt: 'Антикоррозийная защита, огнезащитная обработка и промышленная покраска конструкций',
  },
  serviceMediaFacades: {
    id: 'service-media-facades',
    url: '/img/45954033.png',
    fallbackUrl: '/img/45954161.jpg',
    caption: 'Монтаж медиафасадов и подсветки',
    alt: 'Монтаж крупноформатных медиафасадов и архитектурной подсветки зданий и мостов',
  },
  serviceDismantling: {
    id: 'service-dismantling',
    url: '/img/45954491.jpg',
    caption: 'Демонтажные работы',
    alt: 'Высотный демонтаж промышленных конструкций, газоходов и оборудования',
  },

  /* 8 основных кейсов портфолио (уникальные реальные фото, локально) */
  rmkArena: {
    id: 'rmk-arena',
    url: '/img/45602589.webp',
    fallbackUrl: '/img/45954007.jpg',
    secondaryUrl: '/img/45603449.jpg',
    gallery: [
      '/img/45954007.jpg',
      '/img/45954001.jpg',
      '/img/45954005.jpg',
      '/img/45953999.jpg',
      '/img/45954003.jpg',
    ],
    caption: 'РМК-Арена · г. Челябинск',
    alt: 'РМК-Арена в Челябинске: монтаж вентфасада, фермы и инженерных систем',
  },
  ugmkArena: {
    id: 'ugmk-arena',
    url: '/img/46162529.jpg',
    fallbackUrl: '/img/46564607.jpg',
    secondaryUrl: '/img/46564621.jpg',
    gallery: [
      '/img/46164573.jpg',
      '/img/46003521.jpg',
      '/img/46564659.jpg',
      '/img/46564661.jpg',
      '/img/46564663.jpg',
      '/img/46564665.jpg',
      '/img/46564667.jpg',
      '/img/46564669.jpg',
    ],
    caption: 'УГМК-Арена · г. Екатеринбург',
    alt: 'УГМК-Арена в Екатеринбурге: монтаж декоративного фасада и медиаэкрана 16 000 м²',
  },
  kiberstal: {
    id: 'kiberstal',
    url: '/img/45603727.webp',
    fallbackUrl: '/img/45954483.jpg',
    secondaryUrl: '/img/46006129.jpg',
    gallery: [
      '/img/46006117.jpg',
      '/img/46006121.jpg',
      '/img/46006127.jpg',
      '/img/46006119.jpg',
      '/img/46006123.jpg',
      '/img/46006125.jpg',
      '/img/46006131.jpg',
    ],
    caption: 'Завод «Киберсталь» · г. Первоуральск',
    alt: 'Завод «Киберсталь» в Первоуральске: комплексная реновация и демонтаж газохода 400 м',
  },
  volgaBridge: {
    id: 'volga-bridge',
    url: '/img/53995855.jpg',
    fallbackUrl: '/img/45954161.jpg',
    caption: 'Мост через Волгу · г. Рыбинск',
    alt: 'Мост через Волгу в Рыбинске: высотный монтаж архитектурной подсветки',
  },
  circusDome: {
    id: 'circus-dome',
    url: '/img/45603569.webp',
    fallbackUrl: '/img/46006395.jpg',
    secondaryUrl: '/img/45603061.jpg',
    gallery: [
      '/img/45953849.jpg',
      '/img/45953853.jpg',
      '/img/45953857.jpg',
      '/img/45953861.jpg',
      '/img/45953855.jpg',
      '/img/45953915.jpg',
    ],
    caption: 'Екатеринбургский цирк · г. Екатеринбург',
    alt: 'Екатеринбургский цирк: зачистка, многоэтапная защита и окраска купола',
  },
  congressHall: {
    id: 'congress-hall',
    url: '/img/45801417.webp',
    fallbackUrl: '/img/45954491.jpg',
    secondaryUrl: '/img/46564977.jpg',
    gallery: [
      '/img/46564969.jpg',
      '/img/46164985.jpg',
      '/img/46164987.jpg',
      '/img/45790093.webp',
    ],
    caption: 'Конгресс-холл Екатеринбург-ЭКСПО',
    alt: 'Конгресс-холл Екатеринбург-ЭКСПО: высотный внутренний монтаж вентиляции, потолка и панелей атриума',
  },
  armoryChamber: {
    id: 'armory-chamber',
    url: '/img/53995585.jpg',
    fallbackUrl: '/img/46564607.jpg',
    caption: 'Уральская Оружейная Палата · г. Екатеринбург',
    alt: 'Уральская Оружейная Палата в Екатеринбурге: внутренний высотный монтаж',
  },
  revolutionTowers: {
    id: 'revolution-towers',
    url: '/img/53995995.webp',
    fallbackUrl: '/img/45954007.jpg',
    caption: '«Революшн Тауэрс» · г. Екатеринбург',
    alt: 'Высотный комплекс «Революшн Тауэрс» в Екатеринбурге: фасадные работы на высоте',
  },

  /* 16 объектов секции «Другие выполненные объекты» со старого akrotek.ru/portfolio/ */
  registryRossko: {
    id: 'registry-rossko',
    url: '/img/53997693.webp',
    caption: 'Завод Rossko · г. Верхняя Салда',
    alt: 'Завод Rossko в Верхней Салде: усиление несущих металлоконструкций кровли',
  },
  registryArenaChelyabinsk: {
    id: 'registry-arena-chelyabinsk',
    url: '/img/53997633.webp',
    caption: 'Арена Челябинск · г. Челябинск',
    alt: 'Арена Челябинск: высотный монтаж звукопоглощающих баффлов',
  },
  registrySberbank: {
    id: 'registry-sberbank',
    url: '/img/53997263.png',
    caption: 'Центральный офис Сбербанка · г. Екатеринбург',
    alt: 'Центральный офис Сбербанка в Екатеринбурге: монтаж архитектурной подсветки фасада',
  },
  registryRmkHq: {
    id: 'registry-rmk-hq',
    url: '/img/45799923.webp',
    caption: 'Штаб-квартира РМК · г. Екатеринбург',
    alt: 'Штаб-квартира РМК в Екатеринбурге: высотные работы на фасаде',
  },
  registryAquaticsPalace: {
    id: 'registry-aquatics-palace',
    url: '/img/45799791.webp',
    caption: 'Дворец Водных Видов Спорта · г. Екатеринбург',
    alt: 'Дворец Водных Видов Спорта в Екатеринбурге: высотные строительно-монтажные работы',
  },
  registryManzherok: {
    id: 'registry-manzherok',
    url: '/img/46165265.webp',
    caption: 'ГЛК «Манжерок» · Алтайский край',
    alt: 'ГЛК «Манжерок» в Алтайском крае: высотные монтажные работы',
  },
  registryPalladium: {
    id: 'registry-palladium',
    url: '/img/45799455.jpg',
    caption: 'БЦ «Палладиум» · г. Екатеринбург',
    alt: 'Бизнес-центр «Палладиум» в Екатеринбурге: высотные фасадные работы',
  },
  registrySimaLand: {
    id: 'registry-sima-land',
    url: '/img/45799913.jpg',
    caption: 'РЦ «Сима-Лэнд» · г. Екатеринбург',
    alt: 'Распределительный центр «Сима-Лэнд» в Екатеринбурге: строительно-монтажные работы',
  },
  registryRiverside: {
    id: 'registry-riverside',
    url: '/img/54001379.webp',
    caption: 'ЖК «Риверсайд» · г. Екатеринбург',
    alt: 'ЖК «Риверсайд» в Екатеринбурге: высотные строительно-монтажные и фасадные работы',
  },
  registryBelyParus: {
    id: 'registry-bely-parus',
    url: '/img/53996775.jpg',
    caption: 'ЖК «Белый парус» · г. Екатеринбург',
    alt: 'ЖК «Белый парус» в Екатеринбурге: высотные строительно-монтажные работы',
  },
  registryDominanta: {
    id: 'registry-dominanta',
    url: '/img/53996737.jpg',
    caption: 'ЖК «Доминанта» · г. Екатеринбург',
    alt: 'ЖК «Доминанта» в Екатеринбурге: высотные фасадные работы',
  },
  registryPervyAkadem: {
    id: 'registry-pervy-akadem',
    url: '/img/54002387.jpg',
    caption: 'ЖК «Первый Академ» · г. Екатеринбург',
    alt: 'ЖК «Первый Академ» в Екатеринбурге: высотные строительно-монтажные работы',
  },
  registryAstonVremya: {
    id: 'registry-aston-vremya',
    url: '/img/54002689.webp',
    caption: 'ЖК «Астон Время» · г. Екатеринбург',
    alt: 'ЖК «Астон Время» в Екатеринбурге: высотные фасадные работы',
  },
  registryVeerPark: {
    id: 'registry-veer-park',
    url: '/img/45799939.webp',
    caption: 'ЖК «Веер Парк» · г. Екатеринбург',
    alt: 'ЖК «Веер Парк» в Екатеринбурге: высотные строительно-монтажные работы',
  },
  registryNovokoltsovsky: {
    id: 'registry-novokoltsovsky',
    url: '/img/45799983.webp',
    caption: 'ЖК «Новокольцовский» · г. Екатеринбург',
    alt: 'ЖК «Новокольцовский» в Екатеринбурге: высотные строительно-монтажные работы',
  },
  registryOtradny: {
    id: 'registry-otradny',
    url: '/img/45799989.webp',
    caption: 'ЖК «Отрадный» · г. Екатеринбург',
    alt: 'ЖК «Отрадный» в Екатеринбурге: высотные строительно-монтажные работы',
  },
} as const satisfies Record<string, MediaSlot>;

type MediaKey = keyof typeof RAW_MEDIA;

export const MEDIA = Object.fromEntries(
  (Object.entries(RAW_MEDIA) as [MediaKey, MediaSlot][]).map(([key, slot]) => [
    key,
    {
      ...slot,
      url: withBase(slot.url),
      ...(slot.fallbackUrl ? { fallbackUrl: withBase(slot.fallbackUrl) } : {}),
      ...(slot.secondaryUrl ? { secondaryUrl: withBase(slot.secondaryUrl) } : {}),
      ...(slot.gallery ? { gallery: slot.gallery.map(withBase) } : {}),
    },
  ])
) as unknown as typeof RAW_MEDIA;

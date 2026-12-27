export interface OfficialDocument {
  id: string;
  badge: string;
  title: string;
  description: string;
  url: string;
}

export interface KeyFact {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const COMPANY = {
  fullName: 'ООО «СМК «АКРОТЕК»',
  brandName: 'ООО «СМК Акротэк»',
  shortName: 'СМК «АКРОТЕК»',
  domain: 'https://akrotek.ru',
  inn: '6685220044',
  sroNumber: 'СРО-С-109-11122009',
  sroRegistryUrl: 'https://assrtm.ru/reestr/7aa6173d-13d3-11f1-bb07-941882683c60/',
  phoneDisplay: '+7 982 014-19-19',
  phoneHref: 'tel:+79820141919',
  email: 'info@akrotek.ru',
  emailHref: 'mailto:info@akrotek.ru',
  city: 'г. Екатеринбург',
  streetAddress: 'ул. Ленина, 50Б, офис 503',
  officeAddress: 'г. Екатеринбург, ул. Ленина, 50Б, офис 503',
  geography: 'г. Екатеринбург · Работаем по УрФО и всей России (B2B)',
  coordinates: {
    lat: 56.837228,
    lon: 60.623508,
  },
  maxUrl: 'https://max.ru/u/f9LHodD0cOLaNpszxVITLijppvYbZIj6ERhgC3_e9JSa12_avkFip3syaNw',
  documents: {
    companyCard: 'https://akrotek.ru/files/Kartochka_OOO_SMK_AKROTEK_2.pdf',
    privacyPolicy: 'https://akrotek.ru/files/Politika_obrabotki_PD_OOO_SMK_AKROTEK.pdf',
    privacyConsent: 'https://akrotek.ru/files/Soglasiye_na_obrabotku_OOO_SMK_AKROTEK.pdf',
  },
} as const;

export const OFFICIAL_DOCUMENTS: OfficialDocument[] = [
  {
    id: 'card',
    badge: 'Реквизиты PDF',
    title: 'Карточка предприятия ООО «СМК «АКРОТЕК»',
    description: 'Официальные реквизиты организации для проверки контрагента и подготовки договора подряда.',
    url: COMPANY.documents.companyCard,
  },
  {
    id: 'sro',
    badge: 'Реестр СРО',
    title: `Действующий допуск ${COMPANY.sroNumber}`,
    description: 'Прямая проверка членства и уровня ответственности компании в официальном реестре ассоциации.',
    url: COMPANY.sroRegistryUrl,
  },
  {
    id: 'policy',
    badge: '152-ФЗ · PDF',
    title: 'Политика обработки персональных данных',
    description: 'Положение о порядке сбора, хранения и защиты персональных данных представителей заказчиков.',
    url: COMPANY.documents.privacyPolicy,
  },
  {
    id: 'consent',
    badge: '152-ФЗ · PDF',
    title: 'Согласие на обработку персональных данных',
    description: 'Текст согласия пользователя при отправке контактных данных через формы обратной связи.',
    url: COMPANY.documents.privacyConsent,
  },
];

export const KEY_FACTS: KeyFact[] = [
  {
    id: 'experience',
    value: '2,5 года',
    label: 'Практики в B2B-подряде',
    detail: 'Реализация сложных высотных и строительно-монтажных проектов без громоздкой подъёмной техники.',
  },
  {
    id: 'objects',
    value: '~50 объектов',
    label: 'Успешно реализовано',
    detail: 'Действующие заводы, ледовые и спортивные арены, мостовые переходы, конгресс-холлы и высотные башни.',
  },
  {
    id: 'sro',
    value: 'СРО-С-109-11122009',
    label: 'Официальный допуск СРО',
    detail: 'Аттестованные специалисты, соблюдение требований охраны труда на высоте и полный комплект ИД.',
  },
  {
    id: 'warranty',
    value: 'По всей России',
    label: 'География и гарантия',
    detail: 'Базируемся в Екатеринбурге, оперативно выезжаем на спецпроекты по РФ с гарантией по договору.',
  },
];

import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { COMPANY } from '../data/company';

export function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Обработка персональных данных (152-ФЗ) | ООО «СМК «АКРОТЕК»"
        description="Сведения о порядке обработки персональных данных в ООО «СМК «АКРОТЕК» (ИНН 6685220044) в соответствии с Федеральным законом № 152-ФЗ и официальные документы PDF."
        path="/privacy"
      />

      <section className="border-b border-white/10 bg-[#26343B] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Хлебные крошки" className="flex items-center gap-2 text-xs sm:text-sm text-[#98AEB9]">
            <Link to="/" className="hover:text-white transition-colors">
              Главная
            </Link>
            <span>/</span>
            <span className="text-[#6CECEC]">Обработка ПДн (152-ФЗ)</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-light text-white">
              Обработка и защита персональных данных
            </h1>
            <div className="akrotek-heading-line mt-4 w-64" />
            <p className="mt-5 text-base leading-relaxed text-[#D8E5EA]">
              Сводка правил обработки персональных данных пользователей сайта{' '}
              <span className="font-medium text-[#6CECEC]">akrotek.ru</span> в соответствии с Федеральным законом № 152-ФЗ и прямые ссылки на официальные PDF-документы {COMPANY.fullName}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#192328] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10 text-sm sm:text-base leading-relaxed text-[#D8E5EA]">
              <div className="py-6">
                <h2 className="text-lg sm:text-xl font-medium text-white">
                  1. Оператор персональных данных
                </h2>
                <p className="mt-2.5">
                  Оператором персональных данных является <strong className="text-white">{COMPANY.fullName}</strong>{' '}
                  (ИНН <span className="text-white">{COMPANY.inn}</span>, адрес офиса: {COMPANY.officeAddress}). По вопросам обработки персональных данных вы можете обратиться на электронную почту{' '}
                  <a href={COMPANY.emailHref} className="text-[#6CECEC] underline">
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </div>

              <div className="py-6">
                <h2 className="text-lg sm:text-xl font-medium text-white">
                  2. Состав и цели обработки данных
                </h2>
                <p className="mt-2.5">
                  При отправке формы обратного звонка пользователь указывает имя (или наименование представляемой компании), контактный номер телефона и описание строительно-монтажной задачи. Сведения используются исключительно для обратной связи с представителем заказчика, подготовки коммерческого предложения и преддоговорных консультаций.
                </p>
              </div>

              <div className="py-6">
                <h2 className="text-lg sm:text-xl font-medium text-white">
                  3. Правовые основания и меры защиты (152-ФЗ)
                </h2>
                <p className="mt-2.5">
                  Обработка осуществляется на основании добровольного согласия субъекта персональных данных, подтверждаемого отметкой чекбокса перед отправкой заявки. Оператор применяет организационные и технические меры защиты информации от неправомерного доступа, изменения или распространения.
                </p>
              </div>

              <div className="py-6">
                <h2 className="text-lg sm:text-xl font-medium text-white">
                  4. Уточнение данных и отзыв согласия
                </h2>
                <p className="mt-2.5">
                  Субъект персональных данных вправе запросить информацию об обработке своих данных, потребовать их уточнения или прекращения обработки, направив обращение на адрес{' '}
                  <a href={COMPANY.emailHref} className="text-[#6CECEC] underline">
                    {COMPANY.email}
                  </a>{' '}
                  либо по телефону <span className="text-white">{COMPANY.phoneDisplay}</span>.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="akrotek-glass-hero rounded-3xl p-6 sm:p-7">
                <h2 className="text-lg sm:text-xl font-light text-white">
                  Официальные документы PDF
                </h2>
                <div className="akrotek-heading-line mt-3 w-36" />
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#D8E5EA]">
                  Полные утверждённые редакции документов {COMPANY.fullName}:
                </p>

                <div className="mt-5 divide-y divide-white/10 border-t border-white/10 text-sm">
                  <a
                    href={COMPANY.documents.privacyPolicy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3.5 font-medium text-white transition-colors hover:text-[#6CECEC]"
                  >
                    <span>Политика обработки ПДн</span>
                    <span className="text-xs text-[#6CECEC]">PDF ↗</span>
                  </a>

                  <a
                    href={COMPANY.documents.privacyConsent}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3.5 font-medium text-white transition-colors hover:text-[#6CECEC]"
                  >
                    <span>Согласие на обработку ПДн</span>
                    <span className="text-xs text-[#6CECEC]">PDF ↗</span>
                  </a>

                  <a
                    href={COMPANY.documents.companyCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3.5 font-medium text-white transition-colors hover:text-[#6CECEC]"
                  >
                    <span>Карточка предприятия</span>
                    <span className="text-xs text-[#6CECEC]">PDF ↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

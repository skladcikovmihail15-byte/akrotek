import { Link } from 'react-router-dom';
import { YandexMap } from '../components/ArchitecturalImage';
import { CallbackForm } from '../components/CallbackForm';
import { CopyButton } from '../components/CopyButton';
import { MaxIcon, PhoneFilledIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { COMPANY } from '../data/company';

export function ContactsPage() {

  return (
    <>
      <SeoHead
        title="Контакты | ООО «СМК «АКРОТЕК» (г. Екатеринбург, ул. Ленина, 50Б, оф. 503)"
        description="Контакты ООО «СМК «АКРОТЕК»: г. Екатеринбург, ул. Ленина, 50Б, офис 503 (работаем по всей России), телефон +7 982 014-19-19, email info@akrotek.ru, ИНН 6685220044."
        path="/contacts"
        pageType="ContactPage"
      />

      <section className="border-b border-white/10 bg-[#26343B] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Хлебные крошки" className="flex items-center gap-2 text-xs sm:text-sm text-[#98AEB9]">
            <Link to="/" className="transition-colors duration-300 hover:text-white">
              Главная
            </Link>
            <span>/</span>
            <span className="text-[#6CECEC]">Контакты</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-light text-white">Наши контакты</h1>
            <div className="akrotek-heading-line mt-4 w-56" />
            <p className="mt-5 text-base leading-relaxed text-[#D8E5EA]">
              Принимаем рабочую документацию, тендерные приглашения и заявки на расчёт высотных и строительно-монтажных работ по УрФО и всей территории России.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#192328] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-8">
              <Reveal className="divide-y divide-white/10 border-y border-white/10">
                <div className="py-5">
                  <div className="text-xs text-[#98AEB9]">Офис компании</div>
                  <div className="mt-1 text-lg font-medium text-white">{COMPANY.fullName}</div>
                  <div className="mt-1 text-sm text-[#D8E5EA]">{COMPANY.officeAddress}</div>
                  <div className="mt-1 text-xs text-[#6CECEC]">Работаем по всей России (B2B)</div>
                </div>

                <div className="py-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#98AEB9]">
                    <span>Телефон</span>
                    <CopyButton value={COMPANY.phoneDisplay} label="телефон" />
                  </div>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-1.5 inline-flex items-center gap-2 text-2xl font-medium text-white transition-colors duration-300 hover:text-[#6CECEC]"
                  >
                    <PhoneFilledIcon className="h-5 w-5 text-[#6CECEC]" />
                    <span>{COMPANY.phoneDisplay}</span>
                  </a>
                </div>

                <div className="py-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#98AEB9]">
                    <span>Электронная почта (ТЗ и тендеры)</span>
                    <CopyButton value={COMPANY.email} label="почту" />
                  </div>
                  <a
                    href={COMPANY.emailHref}
                    className="mt-1.5 inline-block text-lg font-medium text-[#6CECEC] transition-colors duration-300 hover:text-white"
                  >
                    {COMPANY.email}
                  </a>
                </div>

                <div className="py-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#98AEB9]">Мессенджер</div>
                    <div className="mt-0.5 text-sm font-medium text-white">Мессенджер MAX</div>
                  </div>
                  <a
                    href={COMPANY.maxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-semibold text-white transition-colors duration-300 hover:border-[#2AA3A3] hover:bg-[#018D8D]"
                  >
                    <MaxIcon className="h-4 w-4 text-[#6CECEC]" />
                    <span>Открыть MAX</span>
                  </a>
                </div>

                <div className="py-5 space-y-2 text-xs text-[#D8E5EA]">
                  <div>ИНН: {COMPANY.inn} · Допуск {COMPANY.sroNumber}</div>
                  <div className="flex flex-wrap gap-4 pt-1">
                    <a
                      href={COMPANY.documents.companyCard}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#6CECEC] underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-white"
                    >
                      Карточка предприятия (PDF) ↗
                    </a>
                    <a
                      href={COMPANY.sroRegistryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#D8E5EA] underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:text-[#6CECEC]"
                    >
                      Реестр СРО ↗
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="akrotek-glass-hero rounded-3xl p-6 sm:p-9 lg:p-10">
                  <h2 className="text-2xl sm:text-3xl font-light text-white">
                    Запросить обратный звонок инженера
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#D8E5EA]">
                    Оставьте прямой контакт специалиста или руководителя проекта. Свяжемся для обсуждения объёмов, сроков и стоимости работ.
                  </p>

                  <div className="mt-7">
                    <CallbackForm formId="contacts-page-callback" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal className="mt-10">
            <YandexMap className="h-[380px]" />
          </Reveal>
        </div>
      </section>
    </>
  );
}

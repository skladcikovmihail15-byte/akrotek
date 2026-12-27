import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PhotoMosaic } from '../components/ArchitecturalImage';
import { AnimatedCounter } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useModals } from '../context/ModalContext';
import { COMPANY, OFFICIAL_DOCUMENTS } from '../data/company';

const ENGINEERING_PRINCIPLES = [
  {
    title: 'Инженерная проработка до выхода на высоту',
    text: 'Изучаем проектные узлы, фактическую геометрию конструкций и режим действующего предприятия. Подбираем оптимальное сочетание канатного доступа, лесов, люлек и спецтехники.',
  },
  {
    title: 'Безопасность и работа без остановки цехов',
    text: 'Бригады укомплектованы аттестованными специалистами по работам на высоте, сварщиками и монтажниками. Встраиваемся в совмещённые графики арен и действующих заводов.',
  },
  {
    title: 'Официальный допуск СРО и гарантия по договору',
    text: `Действующее членство ${COMPANY.sroNumber} открыто проверяется в официальном реестре ассоциации. Сдаём работы техническому надзору с комплектом исполнительной документации.`,
  },
  {
    title: 'Мобилизация по УрФО и всей территории России',
    text: 'Офис и база находятся в Екатеринбурге (ул. Ленина, 50Б, оф. 503). Выезжаем со своим парком высотного, сварочного, бурового и окрасочного оборудования на спецпроекты по РФ.',
  },
];

export function AboutPage() {
  const { openCallbackModal } = useModals();

  return (
    <>
      <SeoHead
        title="О компании, допуск СРО и реквизиты | ООО «СМК «АКРОТЕК»"
        description="Строительно-монтажная компания ООО «СМК «АКРОТЕК» (г. Екатеринбург, ИНН 6685220044, СРО-С-109-11122009). Стандарты безопасности на высоте, география РФ и карточка предприятия."
        path="/about"
      />

      <section className="border-b border-white/10 bg-[#26343B] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Хлебные крошки" className="flex items-center gap-2 text-xs sm:text-sm text-[#98AEB9]">
            <Link to="/" className="hover:text-white transition-colors">
              Главная
            </Link>
            <span>/</span>
            <span className="text-[#6CECEC]">О компании</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h1 className="text-3xl sm:text-5xl font-light text-white">
                О компании {COMPANY.shortName}
              </h1>
              <div className="akrotek-heading-line mt-4 w-60" />

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-white/95">
                {COMPANY.fullName} специализируется на технически сложных высотных и строительно-монтажных работах для промышленных предприятий, спортивных арен, мостовых переходов и высотных комплексов.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D8E5EA]">
                За 2,5 года практики командой реализовано около 50 объектов: от монтажа медиаэкрана площадью 16 000 м² на УГМК-Арене и 3 000 алмазных отверстий на РМК-Арене до демонтажа 400-метрового газохода завода «Киберсталь» и подсветки моста через Волгу в Рыбинске.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openCallbackModal('Обсуждение сотрудничества со страницы О компании')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6CECEC] px-7 py-3 text-sm font-semibold text-[#0B1417] transition-colors hover:bg-white"
                >
                  <span>Связаться с нами</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/portfolio"
                  className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white hover:border-white/60 transition-colors"
                >
                  Смотреть объекты
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <PhotoMosaic />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-8 border-t border-white/14 pt-8 lg:grid-cols-4">
            <div>
              <div className="text-2xl sm:text-3xl font-light text-[#6CECEC]">
                <AnimatedCounter to={2.5} decimals={1} suffix=" года" />
              </div>
              <div className="mt-1 text-sm text-[#D8E5EA]">практики в B2B-подряде</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-light text-[#6CECEC]">
                <AnimatedCounter to={50} prefix="~" suffix=" объектов" />
              </div>
              <div className="mt-1 text-sm text-[#D8E5EA]">успешно реализовано</div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-medium text-white">{COMPANY.sroNumber}</div>
              <div className="mt-1 text-sm text-[#D8E5EA]">официальный допуск СРО</div>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-medium text-white">Вся Россия</div>
              <div className="mt-1 text-sm text-[#D8E5EA]">гарантия по договору</div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#192328] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl sm:text-4xl font-light text-white">
              Стандарты работы и безопасности на высоте
            </h2>
            <div className="akrotek-heading-line mt-4 w-60" />

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              {ENGINEERING_PRINCIPLES.map((item, idx) => (
                <div key={item.title} className="border-t border-white/12 pt-6">
                  <div className="text-xs font-semibold text-[#6CECEC]">0{idx + 1}</div>
                  <h3 className="mt-2 text-lg sm:text-xl font-medium text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D8E5EA]">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#26343B] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="akrotek-glass-hero rounded-3xl p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-light text-white">Реквизиты организации</h2>
                  <div className="akrotek-heading-line mt-3 w-40" />

                  <dl className="mt-5 divide-y divide-white/10 text-sm">
                    <div className="py-3.5">
                      <dt className="text-xs text-[#98AEB9]">Юридическое лицо</dt>
                      <dd className="mt-1 font-medium text-white">{COMPANY.fullName}</dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs text-[#98AEB9]">ИНН</dt>
                      <dd className="mt-1 font-medium text-white">{COMPANY.inn}</dd>
                      <dd className="mt-0.5 text-xs text-[#98AEB9]">
                        Полные банковские реквизиты, КПП и ОГРН указаны в PDF Карточки предприятия
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs text-[#98AEB9]">Допуск СРО</dt>
                      <dd className="mt-1 font-medium text-[#6CECEC]">{COMPANY.sroNumber}</dd>
                      <dd className="mt-1">
                        <a
                          href={COMPANY.sroRegistryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-white underline decoration-white/30 underline-offset-4 hover:text-[#6CECEC]"
                        >
                          <span>Проверить запись в официальном реестре СРО</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs text-[#98AEB9]">Адрес офиса</dt>
                      <dd className="mt-1 text-white">{COMPANY.officeAddress}</dd>
                    </div>
                    <div className="pt-3.5">
                      <dt className="text-xs text-[#98AEB9]">Прямая связь</dt>
                      <dd className="mt-1 text-white">
                        <a href={COMPANY.phoneHref} className="hover:text-[#6CECEC]">
                          {COMPANY.phoneDisplay}
                        </a>{' '}
                        ·{' '}
                        <a href={COMPANY.emailHref} className="text-[#6CECEC] hover:underline">
                          {COMPANY.email}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <h2 className="text-2xl sm:text-3xl font-light text-white">
                  Официальные документы для проверки контрагента
                </h2>
                <div className="akrotek-heading-line mt-3 w-56" />

                <div className="mt-7 divide-y divide-white/12 border-y border-white/12">
                  {OFFICIAL_DOCUMENTS.map((doc) => (
                    <a
                      key={doc.id}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-5 transition-colors"
                    >
                      <div>
                        <div className="text-xs font-medium text-[#6CECEC]">{doc.badge}</div>
                        <div className="mt-1 text-base font-medium text-white group-hover:text-[#6CECEC] transition-colors">
                          {doc.title}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#98AEB9]">
                          {doc.description}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#6CECEC] group-hover:translate-x-0.5 transition-transform">
                        <span>Открыть</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

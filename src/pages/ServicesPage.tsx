import { ArrowRight } from 'lucide-react';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { smoothScrollTo } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useModals } from '../context/ModalContext';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';

export function ServicesPage() {
  const { openCallbackModal } = useModals();

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    event.preventDefault();
    const target = document.getElementById(slug);
    if (target) {
      window.history.replaceState(null, '', `#${slug}`);
      smoothScrollTo(target, { offset: -96 });
    }
  };

  return (
    <>
      <SeoHead
        title="Наши услуги | Строительно-монтажные и высотные работы ООО «СМК «АКРОТЕК»"
        description="Все 8 направлений работ ООО «СМК «АКРОТЕК»: монтаж металлоконструкций, фасадов и сэндвич-панелей, сварочные работы на высоте, инженерные системы, тех. оборудование, АКЗ и огнезащита, медиафасады, демонтаж."
        path="/services"
      />

      <section className="border-b border-white/10 bg-[#26343B] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Хлебные крошки" className="flex items-center gap-2 text-xs sm:text-sm text-[#98AEB9]">
            <Link to="/" className="transition-colors duration-300 hover:text-white">
              Главная
            </Link>
            <span>/</span>
            <span className="text-[#6CECEC]">Услуги</span>
          </nav>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-light text-white">
                Строительно-монтажные и высотные работы
              </h1>
              <div className="akrotek-heading-line mt-4 w-64" />
              <p className="mt-5 text-base leading-relaxed text-[#D8E5EA]">
                Выполняем отдельные специализированные этапы и комплексные многопрофильные подряды по всей России. Действующий допуск{' '}
                <span className="font-medium text-white">{COMPANY.sroNumber}</span> и гарантия по договору.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openCallbackModal('Консультация со страницы Все услуги')}
              className="group self-start lg:self-auto shrink-0 inline-flex items-center gap-2 rounded-full bg-[#6CECEC] px-7 py-3.5 text-sm font-semibold text-[#0B1417] transition-colors duration-400 hover:bg-white"
            >
              <span>Запросить консультацию</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Чистые капсулы с нумерацией 01..08 без декоративных иконок и с плавным Lenis-скроллом */}
          <div className="mt-9 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                onClick={(e) => handleAnchorClick(e, s.slug)}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#1C272C] px-4 py-2 text-xs sm:text-sm font-medium text-[#D8E5EA] transition-colors duration-300 hover:border-white/45 hover:text-white"
              >
                <span className="text-xs text-[#6CECEC] tabular-nums">{s.index}</span>
                <span>{s.tabLabel}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#192328] py-14 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={service.slug}>
                <article
                  id={service.slug}
                  className="scroll-mt-24 border-b border-white/10 pb-16 last:border-b-0 last:pb-0"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div className={`lg:col-span-5 group ${reversed ? 'lg:order-2' : ''}`}>
                      <div className="relative overflow-hidden rounded-2xl border border-white/10">
                        <ArchitecturalImage
                          media={service.media}
                          aspectClassName="aspect-[16/11] lg:aspect-[4/3]"
                          className="!rounded-none"
                        />
                        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#162025]/82 px-3.5 py-1 text-xs font-medium text-white tabular-nums backdrop-blur-sm">
                          {service.index} / 08
                        </span>
                      </div>
                    </div>

                    <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                      <h2 className="text-2xl sm:text-3xl font-light text-white">{service.title}</h2>
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D8E5EA]">
                        {service.description}
                      </p>

                      <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                        {service.operations.map((op) => (
                          <li key={op} className="flex items-start gap-3 py-3 text-sm text-white/95">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2AA3A3]" />
                            <span>{op}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-xs text-[#98AEB9]">
                          Объекты:{' '}
                          <span className="text-[#D8E5EA]">{service.applicableObjects.join(' · ')}</span>
                        </div>

                        <div className="flex shrink-0 items-center gap-4">
                          <Link
                            to="/portfolio"
                            className="text-xs sm:text-sm font-medium text-[#D8E5EA] transition-colors duration-300 hover:text-[#6CECEC]"
                          >
                            Примеры в портфолио →
                          </Link>
                          <button
                            type="button"
                            onClick={() => openCallbackModal(`Запрос расчёта: ${service.title}`)}
                            className="rounded-full bg-[#018D8D] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors duration-400 hover:bg-[#2AA3A3]"
                          >
                            Запросить звонок
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}

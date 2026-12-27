import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { AnimatedCounter, EASE_PREMIUM } from '../components/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useModals } from '../context/ModalContext';
import { COMPANY } from '../data/company';
import { MEDIA } from '../data/media';
import { PROJECTS, REGISTRY_PROJECTS } from '../data/projects';

const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'Все объекты', match: '' },
  { id: 'facades', label: 'Фасады и сэндвич-панели', match: 'Монтаж фасадов' },
  { id: 'metal', label: 'Металлоконструкции и сварка', match: 'металлоконструкций|Сварочные' },
  { id: 'engineering', label: 'Инженерные системы', match: 'инженерных систем' },
  { id: 'media', label: 'Медиафасады и подсветка', match: 'медиафасадов' },
  { id: 'akz-dismantling', label: 'АКЗ и демонтаж', match: 'АКЗ|Демонтажные' },
];

export function PortfolioPage() {
  const { openCallbackModal } = useModals();
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAllRegistry, setShowAllRegistry] = useState(false);

  const visibleRegistry = showAllRegistry ? REGISTRY_PROJECTS : REGISTRY_PROJECTS.slice(0, 8);

  const rule = PORTFOLIO_FILTERS.find((f) => f.id === activeFilter);
  const filteredProjects =
    !rule || !rule.match
      ? PROJECTS
      : PROJECTS.filter((p) => p.workDirections.some((dir) => new RegExp(rule.match, 'i').test(dir)));

  return (
    <>
      <SeoHead
        title="Портфолио и реализованные объекты | ООО «СМК «АКРОТЕК»"
        description="Реализованные высотные и строительно-монтажные проекты ООО «СМК «АКРОТЕК»: РМК-Арена, УГМК-Арена, завод «Киберсталь», мост через Волгу в Рыбинске, Екатеринбургский цирк, Екатеринбург-ЭКСПО и другие объекты."
        path="/portfolio"
        ogImage={MEDIA.ugmkArena.url}
        pageType="CollectionPage"
      />

      <section className="border-b border-white/10 bg-[#26343B] pt-14 pb-10 lg:pt-20 lg:pb-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Хлебные крошки" className="flex items-center gap-2 text-xs sm:text-sm text-[#98AEB9]">
            <Link to="/" className="transition-colors duration-300 hover:text-white">
              Главная
            </Link>
            <span>/</span>
            <span className="text-[#6CECEC]">Портфолио</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-5xl font-light text-white">Наши проекты</h1>
              <div className="akrotek-heading-line mt-4 w-56" />
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8E5EA]">
                Спортивные арены, действующие заводы, мосты и общественные здания. Высотные, фасадные, сварочные, электромонтажные и демонтажные работы по всей России.
              </p>
            </div>

            <div className="lg:col-span-4 flex gap-10 lg:justify-end">
              <div>
                <div className="text-3xl sm:text-4xl font-light text-[#6CECEC]">
                  <AnimatedCounter to={50} prefix="~" />
                </div>
                <div className="mt-1 text-xs text-[#98AEB9]">сданных объектов</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-light text-white">{PROJECTS.length}</div>
                <div className="mt-1 text-xs text-[#98AEB9]">подробных кейсов</div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {PORTFOLIO_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-[#0B1417]'
                      : 'border border-white/15 text-[#D8E5EA] hover:border-white/40 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      transition={{ duration: 0.42, ease: EASE_PREMIUM }}
                      className="absolute inset-0 rounded-full bg-[#6CECEC]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Сетка кейсов с плавной перестройкой */}
      <section className="bg-[#192328] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.42, ease: EASE_PREMIUM }}
                >
                  <ProjectCard project={project} size="lg" showSummary />
                  <div className="mt-3 text-xs leading-relaxed text-[#98AEB9]">
                    Заказчики: <span className="text-[#D8E5EA]">{project.clients.join(', ')}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Другие объекты (все 16 площадок со старого akrotek.ru/portfolio/) */}
      <section className="border-t border-white/10 bg-[#26343B] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl sm:text-4xl font-light text-white">Другие выполненные объекты</h2>
                <div className="akrotek-heading-line mt-4 w-56" />
              </div>
              <span className="text-sm text-[#98AEB9]">
                Показано {visibleRegistry.length} из {REGISTRY_PROJECTS.length} площадок
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {visibleRegistry.map((item) => (
                <div key={item.id} className="group flex flex-col">
                  <ArchitecturalImage
                    media={item.media}
                    aspectClassName="aspect-[4/3]"
                    className="border border-white/10"
                  />
                  <div className="mt-3.5">
                    <div className="text-xs font-medium text-[#6CECEC]">{item.location}</div>
                    <h3 className="mt-1 text-base font-medium text-white">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#98AEB9]">{item.scope}</p>
                  </div>
                </div>
              ))}
            </div>

            {REGISTRY_PROJECTS.length > 8 && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllRegistry((prev) => !prev)}
                  className="rounded-full border border-white/25 px-7 py-3 text-sm font-medium text-white transition-colors duration-300 hover:border-white/60 hover:text-[#6CECEC]"
                >
                  {showAllRegistry
                    ? 'Свернуть список объектов'
                    : `Показать все ${REGISTRY_PROJECTS.length} объектов`}
                </button>
              </div>
            )}
          </Reveal>

          <Reveal className="mt-14">
            <div className="akrotek-glass-hero flex flex-col gap-6 rounded-3xl p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-light text-white">
                  Нужен референс-лист под тендер или расчёт объекта?
                </h3>
                <p className="mt-2 text-sm text-[#D8E5EA]">
                  Направим карточку предприятия, подтверждение допуска {COMPANY.sroNumber} и подготовим коммерческое предложение.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openCallbackModal('Запрос референс-листа и расчёта со страницы Портфолио')}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#6CECEC] px-7 py-3.5 text-sm font-semibold text-[#0B1417] transition-colors duration-400 hover:bg-white"
              >
                <span>Запросить консультацию</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

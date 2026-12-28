import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArchitecturalImage, PhotoMosaic, YandexMap } from '../components/ArchitecturalImage';
import { CallbackForm } from '../components/CallbackForm';
import { CopyButton } from '../components/CopyButton';
import { MaxIcon, PhoneFilledIcon } from '../components/Icons';
import {
  AnimatedCounter,
  EASE_PREMIUM,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useModals } from '../context/ModalContext';
import { COMPANY } from '../data/company';
import { MEDIA } from '../data/media';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';

const TRUSTED_CLIENTS = [
  'АО «Мобиль»',
  'ООО «Киберсталь»',
  'ООО ГК «А1»',
  'ООО «Алюмстрой»',
  'ООО «СТК МТ-Электро»',
  'ООО «СТК М-Электро»',
  'ООО «Равелин»',
  'ООО «Феникс»',
  'ООО «Высота Северо-Запад»',
];

function pickProjects(slugs: string[]) {
  return slugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
}

export function HomePage() {
  const { openCallbackModal } = useModals();
  const [heroBgSrc, setHeroBgSrc] = useState<string>(MEDIA.heroBg.url);
  const [heroBgFailed, setHeroBgFailed] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '14%']);

  const flagshipProjects = pickProjects(['ugmk-arena', 'rmk-arena']);
  const secondaryProjects = pickProjects([
    'zavod-kiberstal',
    'most-cherez-volgu',
    'ekaterinburgskiy-tsirk',
    'kongress-kholl-ekspo',
  ]);

  return (
    <>
      <SeoHead
        title="ООО «СМК «АКРОТЕК» | Строительно-монтажные и высотные работы по всей России"
        description="Строительно-монтажная компания ООО «СМК «АКРОТЕК» (г. Екатеринбург, ул. Ленина, 50Б, оф. 503). Высотный монтаж металлоконструкций, фасадов, инженерных систем, медиафасадов, АКЗ и демонтаж по всей РФ. СРО-С-109-11122009."
        path="/"
        ogImage={MEDIA.heroMain.url}
      />

      {/* 1. HERO */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#192328]">
        {!heroBgFailed && (
          <motion.img
            style={{ y: heroBgY }}
            initial={{ scale: 1.07, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.15, ease: EASE_PREMIUM }}
            src={heroBgSrc}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            onError={() => {
              if (MEDIA.heroBg.fallbackUrl && heroBgSrc !== MEDIA.heroBg.fallbackUrl) {
                setHeroBgSrc(MEDIA.heroBg.fallbackUrl);
              } else {
                setHeroBgFailed(true);
              }
            }}
            className="pointer-events-none absolute -top-[8%] inset-x-0 h-[116%] w-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111A1E]/78 via-[#19252B]/70 to-[#192328]"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.48, ease: EASE_PREMIUM }}
                className="akrotek-glass-hero rounded-[32px] p-7 sm:p-11 lg:p-12"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: EASE_PREMIUM }}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#6CECEC]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2AA3A3]" aria-hidden="true" />
                  <span>Допуск {COMPANY.sroNumber} · УрФО и вся Россия</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.15, ease: EASE_PREMIUM }}
                  className="mt-5 text-3xl sm:text-5xl xl:text-[52px] font-light leading-[1.12] tracking-[-0.03em] text-white"
                >
                  Строительно-монтажные и высотные работы{' '}
                  <span className="font-normal text-[#6CECEC]">любой сложности</span>
                </motion.h1>

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.24, ease: EASE_PREMIUM }}
                  className="akrotek-heading-line mt-6 w-48 origin-left"
                />

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3, ease: EASE_PREMIUM }}
                  className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#D8E5EA]"
                >
                  Реализуем сложные и нестандартные проекты на действующих заводах, аренах, мостах и высотных зданиях без громоздкой подъёмной техники, с соблюдением сроков и стандартов безопасности.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.38, ease: EASE_PREMIUM }}
                  className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
                >
                  <button
                    type="button"
                    onClick={() => openCallbackModal('Расчёт стоимости работ с главного экрана')}
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#6CECEC] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0B1417] transition-colors duration-400 hover:bg-white"
                  >
                    <span>Рассчитать стоимость</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm sm:text-base font-medium text-white transition-colors duration-400 hover:border-white/60"
                  >
                    Смотреть проекты
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.48, delay: 0.14, ease: EASE_PREMIUM }}
                className="akrotek-glass-hero rounded-[28px] p-5 sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.2, ease: EASE_PREMIUM }}
                  className="flex items-center justify-between px-2 pb-3 border-b border-white/10"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#98AEB9]">
                    Направления работ
                  </span>
                  <span className="text-xs font-medium text-[#6CECEC]">8 профилей</span>
                </motion.div>

                <div className="mt-2 divide-y divide-white/8">
                  {SERVICES.map((service, idx) => (
                    <motion.div
                      key={service.slug}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.24 + idx * 0.045,
                        ease: EASE_PREMIUM,
                      }}
                    >
                      <Link
                        to={`/services#${service.slug}`}
                        className="group flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 transition-colors duration-300 hover:bg-white/6"
                      >
                        <span className="flex items-center gap-3.5 text-sm sm:text-[15px] font-medium text-white/90 transition-colors duration-300 group-hover:text-white">
                          <span className="text-xs font-medium text-[#6CECEC] tabular-nums">
                            {service.index}
                          </span>
                          <span>{service.title}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#98AEB9] transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-white" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ПОЛОСА ЗАКАЗЧИКОВ */}
      <section aria-label="Заказчики на наших объектах" className="border-y border-white/10 bg-[#192328] py-7">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <span className="shrink-0 text-xs font-medium uppercase tracking-[0.12em] text-[#98AEB9]">
              Заказчики на наших объектах
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#D8E5EA]/90">
              {TRUSTED_CLIENTS.map((client, idx) => (
                <span key={client} className="inline-flex items-center gap-4">
                  {idx > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#2AA3A3]" />}
                  <span>{client}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. О КОМПАНИИ */}
      <section id="home-about" className="bg-[#26343B] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <h2 className="text-3xl sm:text-5xl font-light text-white">О компании</h2>
                <div className="akrotek-heading-line mt-4 w-56" />

                <div className="mt-7 space-y-4 text-base leading-relaxed text-[#D8E5EA]">
                  <p>
                    {COMPANY.fullName} берёт в работу технически сложные высотные и строительно-монтажные подряды, в том числе задачи, где краны и леса невозможны или неоправданно дороги.
                  </p>
                  <p>
                    Аттестованные промышленные альпинисты, сварщики-разрядники и монтажники работают в графике действующих цехов и крупных стройплощадок. Базируемся в Екатеринбурге, выезжаем по всей России.
                  </p>
                </div>

                <div className="mt-9 grid grid-cols-2 gap-x-7 gap-y-6">
                  <div className="border-t border-white/14 pt-4">
                    <div className="text-2xl sm:text-3xl font-light text-[#6CECEC]">
                      <AnimatedCounter to={2.5} decimals={1} suffix=" года" />
                    </div>
                    <div className="mt-1 text-sm text-[#D8E5EA]">практики в B2B-подряде</div>
                  </div>
                  <div className="border-t border-white/14 pt-4">
                    <div className="text-2xl sm:text-3xl font-light text-[#6CECEC]">
                      <AnimatedCounter to={50} prefix="~" suffix=" объектов" />
                    </div>
                    <div className="mt-1 text-sm text-[#D8E5EA]">сдано заказчикам по РФ</div>
                  </div>
                  <div className="border-t border-white/14 pt-4">
                    <a
                      href={COMPANY.sroRegistryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base sm:text-lg font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-[#6CECEC]"
                    >
                      {COMPANY.sroNumber}
                    </a>
                    <div className="mt-1 text-sm text-[#D8E5EA]">действующий допуск СРО</div>
                  </div>
                  <div className="border-t border-white/14 pt-4">
                    <div className="text-base sm:text-lg font-medium text-white">Договор и гарантия</div>
                    <div className="mt-1 text-sm text-[#D8E5EA]">полный комплект ИД</div>
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <Link
                    to="/about"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-400 hover:border-white/60"
                  >
                    <span>Подробнее о компании</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={COMPANY.documents.companyCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#D8E5EA] underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-[#6CECEC]"
                  >
                    Карточка предприятия (PDF) ↗
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <PhotoMosaic />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. НАШИ УСЛУГИ: чистые фотокарточки 01..08 без декоративных иконок */}
      <section id="home-services" className="scroll-mt-20 border-t border-white/10 bg-[#192328] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl sm:text-5xl font-light text-white">Наши услуги</h2>
                <div className="akrotek-heading-line mt-4 w-56" />
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#98AEB9]">
                  Восемь направлений высотных и строительно-монтажных работ. Берём отдельный этап или весь комплекс под ключ.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openCallbackModal('Консультация по услугам')}
                className="self-start sm:self-auto shrink-0 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors duration-400 hover:border-white/60"
              >
                Запросить консультацию
              </button>
            </div>
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.055}>
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  to={`/services#${service.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/25 sm:aspect-[3/4]"
                >
                  <ArchitecturalImage media={service.media} aspectClassName="h-full w-full !rounded-none" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121A1E] via-[#121A1E]/58 to-[#121A1E]/10" />

                  <span className="absolute left-5 top-5 rounded-full bg-[#162025]/76 px-3 py-1 text-xs font-medium text-[#D8E5EA] tabular-nums backdrop-blur-sm">
                    {service.index}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-lg font-medium leading-snug text-white transition-colors duration-400 group-hover:text-[#6CECEC]">
                      {service.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#C9D6DC] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:opacity-100">
                      {service.shortSummary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white/75 transition-colors duration-400 group-hover:text-[#6CECEC]">
                      <span>Подробнее</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-400 ease-out group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. НАШИ ПРОЕКТЫ */}
      <section id="home-projects" className="border-t border-white/10 bg-[#26343B] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl sm:text-5xl font-light text-white">Наши проекты</h2>
                <div className="akrotek-heading-line mt-4 w-56" />
              </div>
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#D8E5EA] transition-colors duration-300 hover:text-white"
              >
                <span>Все 8 кейсов и реестр объектов</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2" stagger={0.08}>
            {flagshipProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} size="lg" showSummary />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
            {secondaryProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-14">
            <div className="mx-auto max-w-3xl">
              <Link
                to="/portfolio"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#6CECEC] px-8 py-4 text-base font-semibold text-[#0B1417] transition-colors duration-400 hover:bg-white"
              >
                <span>Все проекты</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. НАШИ КОНТАКТЫ */}
      <section id="home-contacts" className="border-t border-white/10 bg-[#192328] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl font-light text-white">Наши контакты</h2>
            <div className="akrotek-heading-line mt-4 w-56" />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-7">
              <Reveal className="space-y-5">
                <div>
                  <div className="text-xl font-medium text-white">{COMPANY.fullName}</div>
                  <p className="mt-1.5 text-sm sm:text-base text-[#D8E5EA]">
                    {COMPANY.officeAddress}
                  </p>
                  <p className="mt-1 text-xs text-[#98AEB9]">
                    Работаем по УрФО и всей территории России (B2B) · ИНН {COMPANY.inn}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/12 py-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#98AEB9]">
                      <span>Телефон</span>
                      <CopyButton value={COMPANY.phoneDisplay} label="телефон" />
                    </div>
                    <a
                      href={COMPANY.phoneHref}
                      className="mt-1 inline-flex items-center gap-2 text-2xl font-medium text-white transition-colors duration-300 hover:text-[#6CECEC]"
                    >
                      <PhoneFilledIcon className="h-5 w-5 text-[#6CECEC]" />
                      <span>{COMPANY.phoneDisplay}</span>
                    </a>
                  </div>
                  <a
                    href={COMPANY.maxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors duration-300 hover:border-[#2AA3A3] hover:bg-[#018D8D]"
                  >
                    <MaxIcon className="h-4 w-4 text-[#6CECEC]" />
                    <span>MAX</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#98AEB9]">
                      <span>Почта для ТЗ и тендеров</span>
                      <CopyButton value={COMPANY.email} label="почту" />
                    </div>
                    <a
                      href={COMPANY.emailHref}
                      className="mt-1 inline-block font-medium text-[#6CECEC] transition-colors duration-300 hover:text-white"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                  <a
                    href={COMPANY.documents.companyCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D8E5EA] underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-[#6CECEC]"
                  >
                    Карточка PDF ↗
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <YandexMap className="h-[300px] lg:h-[320px]" />
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1} className="h-full">
                <div className="akrotek-glass-hero h-full rounded-3xl p-6 sm:p-9 lg:p-10">
                  <h3 className="text-2xl sm:text-3xl font-light text-white">Обсудить задачу с инженером</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D8E5EA]">
                    Оставьте контакты и краткое описание объекта. Перезвоним, изучим документацию и предложим оптимальную технологию высотных работ.
                  </p>
                  <div className="mt-7">
                    <CallbackForm formId="home-contacts-callback" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

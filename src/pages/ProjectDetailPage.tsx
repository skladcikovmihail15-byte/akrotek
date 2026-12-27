import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { EASE_PREMIUM } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';
import { SeoHead } from '../components/SeoHead';
import { useModals } from '../context/ModalContext';
import { COMPANY } from '../data/company';
import { getNextProject, getProjectBySlug } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openCallbackModal } = useModals();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const project = getProjectBySlug(slug);

  const allPhotos: string[] = project
    ? [
        project.media.url,
        ...(project.media.secondaryUrl ? [project.media.secondaryUrl] : []),
        ...(project.media.gallery ?? []),
      ]
    : [];

  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight' && allPhotos.length > 1) {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % allPhotos.length));
      }
      if (e.key === 'ArrowLeft' && allPhotos.length > 1) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, allPhotos.length]);

  if (!project) {
    return (
      <>
        <SeoHead
          title="Объект не найден | Портфолио ООО «СМК «АКРОТЕК»"
          description="Запрошенный кейс не найден в портфолио ООО «СМК «АКРОТЕК»."
          path="/portfolio"
        />
        <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-3xl font-light text-white">Проект не найден</h1>
          <p className="mt-3 text-sm sm:text-base text-[#D8E5EA]">
            Проверьте адрес ссылки или перейдите к полному списку реализованных объектов {COMPANY.fullName}.
          </p>
          <Link
            to="/portfolio"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#6CECEC] px-7 py-3 text-sm font-semibold text-[#0B1417] hover:bg-white"
          >
            <span>← Все проекты</span>
          </Link>
        </section>
      </>
    );
  }

  const nextProject = getNextProject(project.slug);
  const extraGallery = project.media.gallery ?? [];

  return (
    <>
      <SeoHead
        title={`${project.title} (${project.location}) | Проект ООО «СМК «АКРОТЕК»`}
        description={`${project.title}, ${project.location} (${project.period}): ${project.summary} Подрядчик: ООО «СМК «АКРОТЕК», допуск ${COMPANY.sroNumber}.`}
        path={`/portfolio/${project.slug}`}
        ogImage={project.media.url}
      />

      {/* Шапка, обложка и ключевые цифры */}
      <section className="border-b border-white/10 bg-[#26343B] py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Хлебные крошки"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#98AEB9]"
          >
            <Link to="/" className="transition-colors duration-300 hover:text-white">
              Главная
            </Link>
            <span>/</span>
            <Link to="/portfolio" className="transition-colors duration-300 hover:text-white">
              Портфолио
            </Link>
            <span>/</span>
            <span className="text-[#6CECEC]">{project.title}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#6CECEC]">
                <span>{project.location}</span>
                <span className="text-white/30">·</span>
                <span className="text-white">{project.period}</span>
                <span className="text-white/30">·</span>
                <span className="text-[#D8E5EA]">{project.objectType}</span>
              </div>

              <h1 className="mt-3 text-3xl sm:text-5xl font-light text-white">{project.title}</h1>
              <div className="akrotek-heading-line mt-4 w-56" />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#D8E5EA]">
                {project.summary}
              </p>
            </div>

            <div className="shrink-0 lg:text-right">
              <div className="text-xs text-[#98AEB9]">Ключевой показатель</div>
              <div className="mt-1 text-3xl sm:text-4xl font-light text-[#6CECEC]">
                {project.heroMetric}
              </div>
              <div className="mt-1 text-xs text-[#D8E5EA]">{project.heroMetricLabel}</div>
            </div>
          </motion.div>

          {/* Обложка и фото процесса работ с увеличением по клику */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_PREMIUM }}
            className={`mt-8 grid grid-cols-1 gap-5 ${
              project.media.secondaryUrl ? 'lg:grid-cols-12' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label={`Увеличить фото: ${project.title}`}
              className={`${
                project.media.secondaryUrl ? 'lg:col-span-8' : ''
              } group relative block w-full text-left focus:outline-none`}
            >
              <ArchitecturalImage
                media={project.media}
                priority
                aspectClassName={
                  project.media.secondaryUrl ? 'aspect-[16/10] h-full' : 'aspect-[16/9] lg:aspect-[21/9]'
                }
                className="border border-white/10"
              />
              <span className="pointer-events-none absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#192328]/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            {project.media.secondaryUrl && (
              <button
                type="button"
                onClick={() => setLightboxIndex(1)}
                aria-label={`Увеличить фото процесса работ: ${project.title}`}
                className="lg:col-span-4 group relative overflow-hidden rounded-2xl border border-white/10 bg-[#1F2B31] text-left focus:outline-none"
              >
                <img
                  src={project.media.secondaryUrl}
                  alt={`${project.title}, процесс высотных работ`}
                  loading="lazy"
                  className="h-full w-full min-h-[240px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#192328]/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#11191D]/90 to-transparent px-4 py-3 text-xs text-[#D8E5EA]">
                  Процесс производства работ на объекте
                </div>
              </button>
            )}
          </motion.div>

          {/* Симметричная фотогалерея с площадки (4 колонки на десктопе, 8 фото = ровные 4+4) */}
          {extraGallery.length > 0 && (
            <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {extraGallery.map((photoUrl, idx) => {
                const fullIndex = (project.media.secondaryUrl ? 2 : 1) + idx;
                return (
                  <button
                    key={photoUrl}
                    type="button"
                    onClick={() => setLightboxIndex(fullIndex)}
                    aria-label={`Открыть фото ${fullIndex + 1} объекта ${project.title}`}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#1F2B31] focus:outline-none"
                  >
                    <img
                      src={photoUrl}
                      alt={`${project.title}, фото ${fullIndex + 1}`}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Открытая полоса 4 показателей */}
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/12 pt-7 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="text-xl sm:text-2xl font-medium text-[#6CECEC]">{metric.value}</div>
                <div className="mt-1 text-xs sm:text-sm leading-snug text-[#D8E5EA]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Паспорт проекта и описание */}
      <section className="bg-[#192328] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="akrotek-glass-hero rounded-3xl p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-light text-white">Паспорт проекта</h2>
                  <div className="akrotek-heading-line mt-3 w-36" />

                  <dl className="mt-5 divide-y divide-white/10 text-sm">
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#98AEB9]">Локация</dt>
                      <dd className="font-medium text-[#6CECEC] text-right">{project.location}</dd>
                    </div>

                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#98AEB9]">Период</dt>
                      <dd className="font-medium text-white text-right">{project.period}</dd>
                    </div>

                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#98AEB9] shrink-0">Тип объекта</dt>
                      <dd className="font-medium text-white text-right">{project.objectType}</dd>
                    </div>

                    <div className="py-3.5">
                      <dt className="text-[#98AEB9]">Заказчики</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {project.clients.map((client) => (
                          <span
                            key={client}
                            className="rounded-full border border-white/14 bg-white/5 px-3 py-1 text-xs font-medium text-white"
                          >
                            {client}
                          </span>
                        ))}
                      </dd>
                    </div>

                    <div className="py-3.5">
                      <dt className="text-[#98AEB9]">Направления работ</dt>
                      <dd className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6CECEC]">
                        {project.workDirections.join(' · ')}
                      </dd>
                    </div>

                    <div className="pt-3.5">
                      <dt className="text-[#98AEB9]">Подрядчик</dt>
                      <dd className="mt-1 text-xs sm:text-sm text-white">
                        {COMPANY.fullName} ·{' '}
                        <a
                          href={COMPANY.sroRegistryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#6CECEC] underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-white"
                        >
                          {COMPANY.sroNumber}
                        </a>
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() =>
                      openCallbackModal(`Консультация по аналогичной задаче (кейс «${project.title}»)`)
                    }
                    className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6CECEC] px-6 py-3.5 text-sm font-semibold text-[#0B1417] transition-colors duration-400 hover:bg-white"
                  >
                    <span>Консультация по аналогичной задаче</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-12">
              <Reveal>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6CECEC]">
                  01 · Задача проекта
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-light text-white">
                  Условия площадки и требования
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#D8E5EA]">
                  {project.taskDescription}
                </p>
              </Reveal>

              <Reveal className="border-t border-white/10 pt-10">
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6CECEC]">
                  02 · Этапы работ
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-light text-white">
                  Выполненные операции
                </h2>

                <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {project.scopeOfWork.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 py-4">
                      <span className="mt-0.5 text-xs font-semibold text-[#6CECEC]">0{idx + 1}</span>
                      <span className="text-sm sm:text-base leading-relaxed text-white/95">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal className="border-t border-white/10 pt-10">
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6CECEC]">
                  03 · Результат
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-light text-white">
                  Итог для заказчика
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#D8E5EA]">
                  {project.engineeringResult}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Следующий проект */}
      <section className="border-t border-white/10 bg-[#26343B] py-14 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-3 group">
              <Link to={`/portfolio/${nextProject.slug}`}>
                <ArchitecturalImage media={nextProject.media} aspectClassName="aspect-[16/10]" />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="text-xs font-medium text-[#6CECEC]">Следующий проект</div>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-light text-white">
                <Link
                  to={`/portfolio/${nextProject.slug}`}
                  className="transition-colors duration-300 hover:text-[#6CECEC]"
                >
                  {nextProject.title}
                </Link>
              </h2>
              <p className="mt-1.5 text-sm text-[#D8E5EA]">
                {nextProject.location} · {nextProject.period} · {nextProject.heroMetric}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end gap-3">
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:border-white/60"
              >
                Все проекты
              </Link>
              <Link
                to={`/portfolio/${nextProject.slug}`}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#6CECEC] px-6 py-3 text-sm font-semibold text-[#0B1417] transition-colors duration-400 hover:bg-white"
              >
                <span>Следующий кейс</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-400 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox с переключением всех фото галереи */}
      <AnimatePresence>
        {lightboxIndex !== null && allPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX ?? null;
              touchStartXRef.current = null;
              if (startX === null || endX === null || allPhotos.length <= 1) return;
              const delta = endX - startX;
              if (Math.abs(delta) < 42) return;
              if (delta < 0) {
                setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % allPhotos.length));
              } else {
                setLightboxIndex((prev) =>
                  prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length
                );
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1216]/92 backdrop-blur-sm p-4 sm:p-8"
          >
            <div className="absolute left-5 top-6 rounded-full bg-[#192328]/85 px-3.5 py-1.5 text-xs font-medium text-[#D8E5EA] tabular-nums">
              {lightboxIndex + 1} / {allPhotos.length}
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Закрыть просмотр фото"
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#192328]/85 text-white transition-colors duration-300 hover:border-white/60"
            >
              <X className="h-5 w-5" />
            </button>

            {allPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length
                    );
                  }}
                  aria-label="Предыдущее фото"
                  className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#192328]/85 text-white transition-colors duration-300 hover:border-white/60"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % allPhotos.length));
                  }}
                  aria-label="Следующее фото"
                  className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#192328]/85 text-white transition-colors duration-300 hover:border-white/60"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.img
              key={allPhotos[lightboxIndex]}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              src={allPhotos[lightboxIndex]}
              alt={`${project.title}, фото ${lightboxIndex + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[84vh] max-w-[90vw] rounded-2xl border border-white/15 object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

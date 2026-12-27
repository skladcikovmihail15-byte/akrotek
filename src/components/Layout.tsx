import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import { ArrowRight, ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useModals } from '../context/ModalContext';
import { COMPANY } from '../data/company';
import { MEDIA } from '../data/media';
import { SERVICES } from '../data/services';
import { BrandLogo, BrandLogoVertical } from './ArchitecturalImage';
import { MaxIcon, PhoneFilledIcon } from './Icons';
import { ModalsHost } from './ModalsHost';
import { EASE_PREMIUM, setLenisInstance, smoothScrollTo } from './MotionPrimitives';

const NAV_ITEMS = [
  { to: '/about', label: 'О компании' },
  { to: '/services', label: 'Услуги', hasDropdown: true },
  { to: '/portfolio', label: 'Портфолио' },
  { to: '/contacts', label: 'Контакты' },
];

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const hasMountedRef = useRef(false);
  const { openCallbackModal, modalState } = useModals();
  const location = useLocation();

  useEffect(() => {
    hasMountedRef.current = true;
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  /* Инерционный плавный скролл всей страницы (Lenis) */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  /* Останавливаем фоновый скролл, пока открыта модалка */
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (modalState.open) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [modalState.open]);

  /* Плавный переход при смене маршрута или якоря */
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);

    if (location.hash) {
      const id = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          smoothScrollTo(el, { offset: -96 });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    smoothScrollTo(0, { immediate: true });
    return undefined;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#192328] text-white">
      {/* Матовая плавающая шапка */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#223036]/92 backdrop-blur-md">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-[76px] items-center justify-between gap-4">
            <Link
              to="/"
              className="shrink-0 py-1.5 flex items-center transition-opacity duration-300 hover:opacity-85"
              aria-label="ООО «СМК «АКРОТЕК», на главную"
            >
              <BrandLogo src={MEDIA.logo.url} alt={MEDIA.logo.alt} size="md" />
            </Link>

            <nav aria-label="Основная навигация" className="hidden lg:flex items-center">
              {NAV_ITEMS.map((item, idx) => (
                <div key={item.to} className="flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-3.5 xl:mx-4 h-1.5 w-1.5 rounded-full bg-[#2AA3A3]"
                    />
                  )}

                  {item.hasDropdown ? (
                    <div ref={dropdownRef} className="relative flex items-center gap-0.5">
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `py-2 text-[15px] font-medium transition-colors duration-300 ${
                            isActive ? 'text-[#6CECEC]' : 'text-white/90 hover:text-[#6CECEC]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        aria-label="Показать все 8 направлений услуг"
                        aria-expanded={servicesDropdownOpen}
                        onClick={() => setServicesDropdownOpen((prev) => !prev)}
                        className="rounded-full p-1 text-[#98AEB9] transition-colors duration-300 hover:bg-white/10 hover:text-[#6CECEC]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ease-out ${
                            servicesDropdownOpen ? 'rotate-180 text-[#6CECEC]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {servicesDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                            className="absolute left-1/2 top-full mt-3 w-[340px] -translate-x-1/2"
                          >
                            <div className="rounded-2xl border border-white/15 bg-[#1B262B] p-2 shadow-[0_22px_54px_rgba(0,0,0,0.52)]">
                              {SERVICES.map((service) => (
                                <Link
                                  key={service.slug}
                                  to={`/services#${service.slug}`}
                                  onClick={() => setServicesDropdownOpen(false)}
                                  className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm text-[#D8E5EA] transition-colors duration-300 hover:bg-white/8 hover:text-white"
                                >
                                  <span className="flex items-center gap-3">
                                    <span className="text-xs font-medium text-[#6CECEC] tabular-nums">
                                      {service.index}
                                    </span>
                                    <span>{service.title}</span>
                                  </span>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#6CECEC]" />
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `relative py-2 text-[15px] font-medium transition-colors duration-300 ${
                          isActive
                            ? 'text-[#6CECEC] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#6CECEC]'
                            : 'text-white/90 hover:text-[#6CECEC]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </div>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3 shrink-0">
              <a
                href={COMPANY.phoneHref}
                className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#D8E5EA] transition-colors duration-300 hover:text-[#6CECEC]"
              >
                <PhoneFilledIcon className="h-4 w-4 text-[#6CECEC]" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>

              <a
                href={COMPANY.maxUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Мессенджер MAX"
                aria-label="Написать в мессенджер MAX"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#018D8D] text-white transition-colors duration-300 hover:bg-[#2AA3A3]"
              >
                <MaxIcon className="h-[19px] w-[19px]" />
              </a>

              <button
                type="button"
                onClick={() => openCallbackModal()}
                className="whitespace-nowrap rounded-full bg-[#018D8D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#2AA3A3]"
              >
                Написать нам
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              className="inline-flex lg:hidden items-center gap-2 rounded-full border border-white/18 bg-white/6 px-4 py-2 text-sm font-medium text-white transition-colors duration-300"
            >
              {mobileMenuOpen ? (
                <>
                  <span>Закрыть</span>
                  <X className="h-4 w-4 text-[#6CECEC]" />
                </>
              ) : (
                <>
                  <span>Меню</span>
                  <Menu className="h-4 w-4 text-[#6CECEC]" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Тонкая матовая полоса прогресса скролла */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] origin-left bg-[#2AA3A3]"
        />

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.38, ease: EASE_PREMIUM }}
              className="overflow-hidden lg:hidden border-t border-white/10 bg-[#1B252A]/98 backdrop-blur-md"
            >
              <div className="mx-auto max-w-[1280px] px-4 py-5 space-y-4">
                <nav aria-label="Мобильная навигация" className="divide-y divide-white/8">
                  <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                      `flex items-center justify-between py-3.5 text-base font-medium transition-colors duration-300 ${
                        isActive ? 'text-[#6CECEC]' : 'text-white'
                      }`
                    }
                  >
                    <span>Главная</span>
                    <ArrowRight className="h-4 w-4 text-[#6CECEC]" />
                  </NavLink>
                  {NAV_ITEMS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3.5 text-base font-medium transition-colors duration-300 ${
                          isActive ? 'text-[#6CECEC]' : 'text-white'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-[#6CECEC]" />
                    </NavLink>
                  ))}
                </nav>

                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div>
                    <a href={COMPANY.phoneHref} className="block text-base font-semibold text-white">
                      {COMPANY.phoneDisplay}
                    </a>
                    <span className="text-xs text-[#98AEB9]">{COMPANY.officeAddress}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <a
                      href={COMPANY.maxUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white"
                    >
                      <MaxIcon className="h-4 w-4 text-[#6CECEC]" />
                      <span>MAX</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openCallbackModal();
                      }}
                      className="flex-1 rounded-full bg-[#6CECEC] px-5 py-2.5 text-sm font-semibold text-[#0B1417]"
                    >
                      Написать нам
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={hasMountedRef.current ? { opacity: 0, y: 8 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: EASE_PREMIUM }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Матовый сланцевый футер с вертикальным логотипом АКРОТЭК */}
      <footer className="border-t border-white/10 bg-[#162025] text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
              <Link to="/" aria-label="На главную страницу АКРОТЕК" className="transition-opacity duration-300 hover:opacity-85">
                <BrandLogoVertical />
              </Link>
              <p className="mt-4 text-sm text-[#D8E5EA]">© 2025–2026 {COMPANY.fullName}</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#98AEB9]">
                Строительно-монтажные и высотные работы любой сложности по УрФО и всей территории России.
              </p>
            </div>

            <div className="md:col-span-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#98AEB9]">
                Навигация
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D8E5EA]">
                <li>
                  <Link to="/about" className="transition-colors duration-300 hover:text-[#6CECEC]">
                    О компании
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition-colors duration-300 hover:text-[#6CECEC]">
                    Наши услуги
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="transition-colors duration-300 hover:text-[#6CECEC]">
                    Портфолио объектов
                  </Link>
                </li>
                <li>
                  <Link to="/contacts" className="transition-colors duration-300 hover:text-[#6CECEC]">
                    Контакты
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-5 space-y-3 text-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#98AEB9]">
                Документы и реквизиты
              </div>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={COMPANY.documents.companyCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-[#6CECEC] hover:decoration-[#6CECEC]"
                  >
                    <span>Карточка предприятия (PDF)</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#6CECEC]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.sroRegistryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#D8E5EA] underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:text-[#6CECEC] hover:decoration-[#6CECEC]"
                  >
                    <span>Допуск {COMPANY.sroNumber} в реестре СРО</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#6CECEC]" aria-hidden="true" />
                  </a>
                </li>
                <li className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={COMPANY.documents.privacyPolicy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D8E5EA] underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:text-[#6CECEC]"
                  >
                    Политика конфиденциальности (PDF)
                  </a>
                  <span className="text-white/25">·</span>
                  <Link to="/privacy" className="text-[#98AEB9] transition-colors duration-300 hover:text-[#6CECEC]">
                    152-ФЗ
                  </Link>
                </li>
              </ul>

              <div className="pt-3 border-t border-white/10 text-xs text-[#98AEB9] space-y-1">
                <div>ИНН: {COMPANY.inn}</div>
                <div>
                  {COMPANY.officeAddress} ·{' '}
                  <a href={COMPANY.phoneHref} className="text-[#D8E5EA] transition-colors duration-300 hover:text-[#6CECEC]">
                    {COMPANY.phoneDisplay}
                  </a>{' '}
                  ·{' '}
                  <a href={COMPANY.emailHref} className="text-[#D8E5EA] transition-colors duration-300 hover:text-[#6CECEC]">
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <ModalsHost />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { COMPANY } from '../data/company';
import { MEDIA, type MediaSlot } from '../data/media';

interface ArchitecturalImageProps {
  media: MediaSlot;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  swapOnHover?: boolean;
}

export function ArchitecturalImage({
  media,
  className = '',
  aspectClassName = 'aspect-[16/10]',
  priority = false,
  swapOnHover = false,
}: ArchitecturalImageProps) {
  const [currentSrc, setCurrentSrc] = useState<string>(media.url);
  const [failedAll, setFailedAll] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(media.url);
    setFailedAll(false);
    setSecondaryFailed(false);
  }, [media.url]);

  const handleError = () => {
    if (media.fallbackUrl && currentSrc !== media.fallbackUrl) {
      setCurrentSrc(media.fallbackUrl);
      return;
    }
    setFailedAll(true);
  };

  const canRenderImg = Boolean(currentSrc) && !failedAll;

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#1F2B31] ${aspectClassName} ${className}`}>
      {canRenderImg ? (
        <>
          <img
            src={currentSrc}
            alt={media.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={handleError}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {swapOnHover && media.secondaryUrl && !secondaryFailed && (
            <img
              src={media.secondaryUrl}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              onError={() => setSecondaryFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
            />
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121B1F]/45 via-transparent to-transparent" />
        </>
      ) : (
        <div
          role="img"
          aria-label={media.alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#263238] p-6 text-center"
        >
          <img src={MEDIA.logoIcon.url} alt="" aria-hidden="true" className="h-12 w-auto opacity-80" />
          <span className="mt-3 text-sm font-medium text-white/90">{media.caption}</span>
          <span className="mt-1 text-xs text-[#98AEB9]">{COMPANY.shortName}</span>
        </div>
      )}
    </div>
  );
}

interface BrandLogoProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ src = MEDIA.logo.url, alt = MEDIA.logo.alt, size = 'md' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const heightClass = size === 'lg' ? 'h-11 sm:h-12' : size === 'sm' ? 'h-7 sm:h-8' : 'h-9 sm:h-11';

  if (!failed) {
    return (
      <span className="inline-flex items-center">
        <img
          src={src}
          alt={alt}
          width={1063}
          height={230}
          onError={() => setFailed(true)}
          className={`w-auto object-contain select-none ${heightClass}`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="32" height="28" viewBox="0 0 48 42" fill="none" aria-hidden="true" className="shrink-0">
        <path
          d="M4 39L24 4L44 39H33.5C30 39 27.5 36.2 24.5 32.5C21.8 29.2 19.8 27.8 16.5 28.5L19.5 23.5C23.5 23.2 26.2 26.2 29.2 30C31.2 32.5 32.8 34 35.5 34L24 13.5L10.2 39H4Z"
          fill="#2AA3A3"
        />
      </svg>
      <span className="text-lg font-semibold tracking-[0.16em] text-white">АКРОТЭК</span>
    </span>
  );
}

/* Оригинальный вертикальный SVG-логотип АКРОТЭК с фирменным шрифтом со старого akrotek.ru */
export function BrandLogoVertical() {
  const [svgFailed, setSvgFailed] = useState(false);

  if (!svgFailed) {
    return (
      <span className="inline-flex items-center select-none">
        <img
          src={MEDIA.logoVertical.url}
          alt={MEDIA.logoVertical.alt}
          onError={() => setSvgFailed(true)}
          className="h-[88px] w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <div className="inline-flex flex-col items-center text-center select-none">
      <img src={MEDIA.logoIcon.url} alt={MEDIA.logoIcon.alt} className="h-11 w-auto object-contain" />
      <span className="mt-2.5 text-lg font-semibold tracking-[0.24em] text-white">АКРОТЭК</span>
    </div>
  );
}

/* Фото-мозаика реальных работ вместо схематичной карты */
export function PhotoMosaic({ className = '' }: { className?: string }) {
  return (
    <div className={`grid h-[340px] grid-cols-2 grid-rows-2 gap-3 sm:h-[460px] sm:gap-4 ${className}`}>
      <ArchitecturalImage media={MEDIA.serviceFacades} aspectClassName="row-span-2 h-full w-full" />
      <ArchitecturalImage media={MEDIA.serviceWelding} aspectClassName="h-full w-full" />
      <ArchitecturalImage media={MEDIA.serviceMetal} aspectClassName="h-full w-full" />
    </div>
  );
}

/* Всегда живая Яндекс Карта офиса */
export function YandexMap({ className = '' }: { className?: string }) {
  const { lat, lon } = COMPANY.coordinates;
  const src = `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=16&pt=${lon}%2C${lat}%2Cpm2gnm`;

  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 bg-[#1F2B31] ${className}`}>
      <iframe
        title={`Офис ${COMPANY.fullName} на Яндекс Карте: ${COMPANY.officeAddress}`}
        src={src}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0"
      />
    </div>
  );
}

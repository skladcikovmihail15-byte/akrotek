import { useEffect } from 'react';
import { COMPANY } from '../data/company';
import { MEDIA } from '../data/media';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  pageType?: string;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  ogImage = MEDIA.heroMain.url,
  pageType = 'WebPage',
}: SeoHeadProps) {
  useEffect(() => {
    const canonicalUrl = `${COMPANY.domain}${path === '/' ? '/' : path}`;
    document.title = title;

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:type', 'website');

    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${COMPANY.domain}/#organization`,
          name: COMPANY.fullName,
          alternateName: [COMPANY.shortName, COMPANY.brandName],
          url: COMPANY.domain,
          logo: `${COMPANY.domain}/logo-akrotek.png`,
          telephone: COMPANY.phoneDisplay,
          email: COMPANY.email,
          taxID: COMPANY.inn,
          identifier: [
            {
              '@type': 'PropertyValue',
              name: 'ИНН',
              value: COMPANY.inn,
            },
            {
              '@type': 'PropertyValue',
              name: 'Регистрационный номер СРО',
              value: COMPANY.sroNumber,
              url: COMPANY.sroRegistryUrl,
            },
          ],
          areaServed: 'RU',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Екатеринбург',
            streetAddress: COMPANY.streetAddress,
            addressCountry: 'RU',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: COMPANY.coordinates.lat,
            longitude: COMPANY.coordinates.lon,
          },
        },
        {
          '@type': 'WebSite',
          '@id': `${COMPANY.domain}/#website`,
          url: COMPANY.domain,
          name: COMPANY.fullName,
          inLanguage: 'ru-RU',
          publisher: { '@id': `${COMPANY.domain}/#organization` },
        },
        {
          '@type': pageType,
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description,
          inLanguage: 'ru-RU',
          isPartOf: { '@id': `${COMPANY.domain}/#website` },
          about: { '@id': `${COMPANY.domain}/#organization` },
        },
      ],
    };

    let scriptEl = document.head.querySelector<HTMLScriptElement>('script[data-akrotek-jsonld]');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-akrotek-jsonld', 'true');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [title, description, path, ogImage, pageType]);

  return null;
}

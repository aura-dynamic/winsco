import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoConfig {
  title: string;
  description: string;
  path: string; // e.g. '/en/' or '/ar/about/'
  lang: 'en' | 'ar';
  includeServicesSchema?: boolean;
  preloadHero?: boolean;
}

const SITE_URL = 'https://www.winsco.ly';
const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/hero-platform.webp`;

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  update(config: SeoConfig): void {
    const canonicalUrl = `${SITE_URL}${config.path}`;
    const slug = config.path.replace(/^\/(en|ar)/, '');
    const locale = config.lang === 'ar' ? 'ar_LY' : 'en_US';

    this.title.setTitle(config.title);
    this.meta.updateTag({ name: 'description', content: config.description });

    // Canonical & Hreflang
    this.setLink('canonical', canonicalUrl);
    this.setLink('alternate', `${SITE_URL}/en${slug}`, 'en');
    this.setLink('alternate', `${SITE_URL}/ar${slug}`, 'ar');
    this.setLink('alternate', `${SITE_URL}/`, 'x-default');

    // Open Graph
    this.meta.updateTag({ property: 'og:title', content: config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:locale', content: locale });
    this.meta.updateTag({ property: 'og:site_name', content: 'WINSCO (Worthy Inspection Company)' });
    this.meta.updateTag({ property: 'og:image', content: DEFAULT_OG_IMAGE });

    // Twitter / X
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: config.title });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image', content: DEFAULT_OG_IMAGE });

    // JSON-LD Structured Data
    this.setJsonLd(config);

    // Preload LCP hero image only on Home
    this.syncHeroPreload(!!config.preloadHero);
  }

  private syncHeroPreload(enable: boolean): void {
    const id = 'winsco-hero-preload';
    const existing = this.document.head.querySelector<HTMLLinkElement>(`link#${id}`);
    if (!enable) {
      existing?.remove();
      return;
    }
    const link = existing ?? this.document.createElement('link');
    link.id = id;
    link.setAttribute('rel', 'preload');
    link.setAttribute('as', 'image');
    link.setAttribute('type', 'image/avif');
    link.removeAttribute('href');
    link.setAttribute(
      'imagesrcset',
      'assets/images/hero-platform-480.avif 480w, assets/images/hero-platform-768.avif 768w, assets/images/hero-platform.avif 1376w',
    );
    link.setAttribute('imagesizes', '100vw');
    link.setAttribute('fetchpriority', 'high');
    if (!existing) {
      this.document.head.appendChild(link);
    }
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang
      ? `link[rel="${rel}"][hreflang="${hreflang}"]`
      : `link[rel="${rel}"]`;
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.rel = rel;
      if (hreflang) link.hreflang = hreflang;
      this.document.head.appendChild(link);
    }
    link.href = href;
  }

  private setJsonLd(config: SeoConfig): void {
    const id = 'winsco-jsonld';
    let script = this.document.head.querySelector<HTMLScriptElement>(`script#${id}`);
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }

    const orgId = `${SITE_URL}/#organization`;
    const organization = {
      '@type': 'Organization',
      '@id': orgId,
      name: 'WINSCO (Worthy Inspection Company)',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/assets/img/logo.webp`,
      telephone: '+218 91 111 10 17',
      email: 'winsco.infos@winsco.ly',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Gargaresh Road, km 7',
        addressLocality: 'Tripoli',
        addressCountry: 'LY',
      },
    };

    const graph: Record<string, unknown>[] = [organization];

    if (config.includeServicesSchema) {
      graph.push({
        '@type': 'Service',
        name: 'Oilfield Inspection & Technical Support Services',
        description:
          'Independent inspection, non-destructive testing (NDT), OCTG inspection, drilling and completion equipment inspection, and technical support services.',
        provider: { '@id': orgId },
        areaServed: 'Libya',
      });
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }
}

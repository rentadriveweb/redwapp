import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../environments/environment';

export interface PageSeoConfig {
  /** Document <title> and og:title / twitter:title */
  title: string;
  /** meta description and og:description / twitter:description */
  description: string;
  /** Route path, e.g. '/', '/about', '/fleet' — used to build the canonical + og:url */
  path: string;
  /** Optional absolute image URL for social sharing cards */
  image?: string;
  /** Optional override, defaults to 'website' */
  ogType?: string;
  /** Set true for pages that shouldn't appear in search results (e.g. the
   * per-visitor checkout form) — adds <meta name="robots" content="noindex, follow">. */
  noindex?: boolean;
}

/**
 * Centralized SEO: sets the document title, meta description, Open Graph tags,
 * Twitter Card tags, and the canonical <link> for the current route.
 * Call `setPage(...)` from each routed page component's ngOnInit.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly defaultImage = `${environment.siteUrl}/assets/images/logo-large.png`;

  constructor(
    private titleService: Title,
    private metaService: Meta,
    @Inject(DOCUMENT) private document: Document
  ) {}

  setPage(config: PageSeoConfig): void {
    const fullTitle = config.title;
    const url = config.path === '/' ? `${environment.siteUrl}/` : `${environment.siteUrl}${config.path}`;
    const image = config.image ?? this.defaultImage;

    this.titleService.setTitle(fullTitle);

    this.setTag('name', 'description', config.description);
    this.setTag('name', 'robots', config.noindex ? 'noindex, follow' : 'index, follow');

    // Open Graph
    this.setTag('property', 'og:title', fullTitle);
    this.setTag('property', 'og:description', config.description);
    this.setTag('property', 'og:type', config.ogType ?? 'website');
    this.setTag('property', 'og:url', url);
    this.setTag('property', 'og:image', image);
    this.setTag('property', 'og:site_name', 'Rent A Drive');

    // Twitter Card
    this.setTag('name', 'twitter:card', 'summary_large_image');
    this.setTag('name', 'twitter:title', fullTitle);
    this.setTag('name', 'twitter:description', config.description);
    this.setTag('name', 'twitter:image', image);

    this.setCanonical(url);
  }

  private setTag(attr: 'name' | 'property', key: string, content: string): void {
    this.metaService.updateTag({ [attr]: key, content } as any);
  }

  private setCanonical(url: string): void {
    let link: HTMLLinkElement | null = this.document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}

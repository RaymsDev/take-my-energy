import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { forkJoin, shareReplay, Subscription } from 'rxjs';
import { DEFAULT_SEO_IMAGE, SEO_PAGES, SITE_NAME, SITE_URL } from '../configs';
import { createStructuredData } from '../data/services.data';
import { HealthcareService } from './healthcare.service';
import { JsonLdService } from './json-ld.service';
import { OfficesService } from './offices.service';

/** Title, description, canonical link, sharing tags and structured data. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly jsonLd = inject(JsonLdService);
  private readonly content$ = forkJoin([
    inject(HealthcareService).getHealthcareContent(),
    inject(OfficesService).getMassageHomeContent(),
  ]).pipe(shareReplay(1));
  private structuredData?: Subscription;

  setPage(path: string): void {
    const page = SEO_PAGES[path];

    this.document.querySelector('link[rel="canonical"]')?.remove();
    this.structuredData?.unsubscribe();
    this.jsonLd.clear();
    this.title.setTitle(page?.title ?? SITE_NAME);
    this.meta.updateTag({
      name: 'robots',
      content: page ? 'index, follow, max-image-preview:large' : 'noindex',
    });
    if (!page) return;

    const url = `${SITE_URL}/${path}`;
    const image = page.image ?? DEFAULT_SEO_IMAGE;
    const canonical = this.document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    this.document.head.appendChild(canonical);

    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({
      property: 'og:description',
      content: page.description,
    });
    this.meta.updateTag({
      property: 'og:image',
      content: `${SITE_URL}/assets/meta/${image.file}`,
    });
    this.meta.updateTag({ property: 'og:image:alt', content: image.alt });

    this.structuredData = this.content$.subscribe(([cares, offices]) =>
      this.jsonLd.setStructuredData(createStructuredData(path, cares, offices)),
    );
  }
}

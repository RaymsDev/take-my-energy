import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SEO_PAGES, toSeoPath } from '../configs';
import { Healthcare } from '../models/healthcare.model';
import { OfficeContent } from '../models/office.model';
import { SeoService } from './seo.service';

const CARES = [
  {
    id: 3,
    title: 'Massage Prénatal',
    description: 'Un massage doux.',
    img: 'assets/pregnant.webp',
    duration: { value: 60, unitText: 'min' },
    audience: 'Femmes enceintes',
    products: {
      'Saint Léger Triey': {
        price: { value: 60, currency: 'EUR' },
        bookingUrl: 'https://example.com',
      },
    },
  },
] as unknown as Healthcare[];
const OFFICES: OfficeContent[] = [
  {
    id: 'saint-leger-triey',
    title: 'Cabinet de Saint-Léger-Triey',
    address: '7 rue haute, 21270 Saint-Léger-Triey',
    officeFilter: 'Saint Léger Triey',
  },
];

describe('SeoService', () => {
  let service: SeoService;
  let head: HTMLHeadElement;

  const attribute = (selector: string, name = 'content') =>
    head.querySelector(selector)?.getAttribute(name);
  const structuredData = () =>
    head.querySelector('script[type="application/ld+json"]')?.textContent ?? '';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(SeoService);
    head = TestBed.inject(DOCUMENT).head;
  });

  it('describes a care page with its own tags and prices', () => {
    service.setPage('massage/prenatal-massage');
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('data/healthcare.json').flush(CARES);
    http.expectOne('data/offices.json').flush(OFFICES);

    const url = 'https://cinqdecoeur.fr/massage/prenatal-massage';
    expect(attribute('link[rel="canonical"]', 'href')).toBe(url);
    expect(attribute('meta[property="og:url"]')).toBe(url);
    expect(attribute('meta[name="robots"]')).toContain('index, follow');

    const service3 = JSON.parse(structuredData())['@graph'].find(
      (node: { '@type': string }) => node['@type'] === 'Service',
    );
    expect(service3.offers[0].price).toBe(60);
  });

  it('shares a page with its own photo, or the default one', () => {
    const image = 'meta[property="og:image"]';

    service.setPage('about');
    expect(attribute(image)).toBe(
      'https://cinqdecoeur.fr/assets/meta/about.jpg',
    );
    expect(attribute('meta[property="og:image:alt"]')).toContain('Jean-Luc');

    service.setPage('legal-mentions');
    expect(attribute(image)).toBe(
      'https://cinqdecoeur.fr/assets/meta/landscape.jpg',
    );
  });

  it('keeps the email out of the structured data', () => {
    service.setPage('');
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('data/healthcare.json').flush(CARES);
    http.expectOne('data/offices.json').flush(OFFICES);

    expect(structuredData()).toContain('Cinq de Cœur');
    expect(structuredData()).not.toContain('@gmail');
    expect(structuredData()).not.toContain('"email"');
  });

  it('hides unknown pages, such as the admin, from search engines', () => {
    service.setPage('healthcare');
    service.setPage('admin/login');

    expect(attribute('meta[name="robots"]')).toBe('noindex');
    expect(head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(structuredData()).toBe('');
  });

  it('ignores slashes, query params and fragments in the address', () => {
    expect(toSeoPath('/healthcare/?soin=3#contact')).toBe('healthcare');
    expect(toSeoPath('/')).toBe('');
  });

  it('gives every page a unique title and a description that fits', () => {
    const pages = Object.values(SEO_PAGES);

    expect(new Set(pages.map(({ title }) => title)).size).toBe(pages.length);
    for (const { title, description } of pages) {
      expect(title.length).withContext(title).toBeLessThanOrEqual(62);
      expect(description.length).withContext(title).toBeLessThanOrEqual(160);
    }
  });
});

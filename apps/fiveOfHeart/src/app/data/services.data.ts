import {
  BreadcrumbList,
  FAQPage,
  Graph,
  HealthAndBeautyBusiness,
  Offer,
  Person,
  Place,
  PostalAddress,
  Service,
  Thing,
  WebPage,
  WebSite,
} from 'schema-dts';
import { SEO_PAGES, SITE_CONFIG, SITE_NAME, SITE_URL } from '../configs';
import { Healthcare } from '../models/healthcare.model';
import { OfficeContent } from '../models/office.model';
import { createFaq } from '../utils/faq.utils';
import { formatDuration } from '../utils/healthcare.utils';

const BUSINESS = { '@id': `${SITE_URL}/#business` };
const PERSON = { '@id': `${SITE_URL}/#jean-luc-laffuge` };
const WEBSITE = { '@id': `${SITE_URL}/#website` };
/** Pages that describe the whole offer. */
const CATALOG_PATHS = ['', 'healthcare'];

/** Everything search engines and assistants should know about a page. */
export function createStructuredData(
  path: string,
  cares: Healthcare[],
  offices: OfficeContent[],
): Graph {
  const care = cares.find(({ id }) => id === SEO_PAGES[path].careId);
  const nodes: Thing[] = [
    createWebsite(),
    createBusiness(cares, offices, CATALOG_PATHS.includes(path)),
    createPerson(),
    createPage(path),
  ];

  if (path) nodes.push(createBreadcrumb(path));
  if (care) nodes.push(createService(care, offices));
  if (path === 'session') nodes.push(createFaqPage(cares, offices));

  return { '@context': 'https://schema.org', '@graph': nodes };
}

function createWebsite(): WebSite {
  return {
    '@type': 'WebSite',
    ...WEBSITE,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: '5 de Cœur',
    inLanguage: 'fr-FR',
    publisher: BUSINESS,
  };
}

function createBusiness(
  cares: Healthcare[],
  offices: OfficeContent[],
  withCatalog: boolean,
): HealthAndBeautyBusiness {
  const places = offices.filter(({ address }) => address);

  return {
    '@type': 'HealthAndBeautyBusiness',
    ...BUSINESS,
    name: SITE_NAME,
    // The second one is the exact name of the Google listing.
    alternateName: [
      '5 de Cœur',
      '5 DE CŒUR - Magnétiseur, Soins Énergétiques et Coupeur de feu',
    ],
    description:
      'Magnétiseur et coupeur de feu : soins énergétiques et massages de bien-être par Jean-Luc Laffuge, dans trois cabinets autour de Dijon et en entreprise.',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    image: `${SITE_URL}/assets/meta/landscape.jpg`,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    // The email stays out of here: the footer protects it with a captcha.
    telephone: atob(SITE_CONFIG['PHONE']),
    founder: PERSON,
    address: toPostalAddress(places[0]),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 47.3147725,
      longitude: 5.3613172,
    },
    hasMap: 'https://maps.app.goo.gl/D8ptQFEUPZfaFJ467',
    location: places.map(createPlace),
    areaServed: [
      { '@type': 'City', name: 'Dijon' },
      { '@type': 'AdministrativeArea', name: "Côte-d'Or" },
    ],
    sameAs: [
      SITE_CONFIG['FACEBOOK'],
      SITE_CONFIG['GOOGLE'],
      SITE_CONFIG['BOOKING'],
    ],
    ...(withCatalog && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Soins et massages',
        itemListElement: cares.map((care) => createService(care, offices)),
      },
    }),
  };
}

function createPerson(): Person {
  return {
    '@type': 'Person',
    ...PERSON,
    name: 'Jean-Luc Laffuge',
    jobTitle: 'Énergéticien et magnétiseur',
    knowsAbout: [
      'Magnétisme',
      'Soins énergétiques',
      'Coupeur de feu',
      'Massage de bien-être',
    ],
    url: `${SITE_URL}/about`,
    image: `${SITE_URL}/assets/profiles/profile_picture_sweet.webp`,
    worksFor: BUSINESS,
    sameAs: [SITE_CONFIG['LINKEDIN'], SITE_CONFIG['FACEBOOK']],
  };
}

function createPage(path: string): WebPage {
  const { title, description } = SEO_PAGES[path];
  const url = `${SITE_URL}/${path}`;
  const page = {
    '@id': `${url}#page`,
    url,
    name: title,
    description,
    inLanguage: 'fr-FR',
    isPartOf: WEBSITE,
    ...(path && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
  };

  return path === 'about'
    ? { '@type': 'ProfilePage', ...page, mainEntity: PERSON }
    : { '@type': 'WebPage', ...page, about: BUSINESS };
}

function createBreadcrumb(path: string): BreadcrumbList {
  const parents = path.startsWith('massage/') ? ['', 'healthcare'] : [''];

  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}/${path}#breadcrumb`,
    itemListElement: [...parents, path].map((step, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: SEO_PAGES[step].label,
      item: `${SITE_URL}/${step}`,
    })),
  };
}

function createService(care: Healthcare, offices: OfficeContent[]): Service {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/healthcare#service-${care.id}`,
    name: care.title,
    description: `${care.description} Durée : ${formatDuration(care)}.`,
    image: `${SITE_URL}/${care.img}`,
    audience: { '@type': 'Audience', audienceType: care.audience },
    provider: BUSINESS,
    offers: Object.entries(care.products).flatMap(
      ([officeKey, { price, bookingUrl }]): Offer[] => {
        const office = offices.find((item) => item.officeFilter === officeKey);
        if (typeof price === 'string' || !office) return [];

        return [
          {
            '@type': 'Offer',
            price: price.value,
            priceCurrency: price.currency,
            url: bookingUrl,
            availableAtOrFrom: { '@id': placeId(office) },
          },
        ];
      },
    ),
  };
}

function createFaqPage(cares: Healthcare[], offices: OfficeContent[]): FAQPage {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/session#faq`,
    mainEntity: createFaq(cares, offices).map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

function createPlace(office: OfficeContent): Place {
  return {
    '@type': 'Place',
    '@id': placeId(office),
    name: office.title,
    address: toPostalAddress(office),
  };
}

function placeId({ address }: OfficeContent): string {
  return `${SITE_URL}/office#${address?.match(/\d{5}/)?.[0]}`;
}

/** "7 rue haute, 21270 Saint-Léger-Triey" */
function toPostalAddress({ address = '' }: OfficeContent): PostalAddress {
  const [, streetAddress, postalCode, addressLocality] =
    address.match(/^(.+), (\d{5}) (.+)$/) ?? [];

  return {
    '@type': 'PostalAddress',
    streetAddress,
    postalCode,
    addressLocality,
    addressRegion: 'Bourgogne-Franche-Comté',
    addressCountry: 'FR',
  };
}

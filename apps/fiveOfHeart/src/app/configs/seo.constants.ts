export const SITE_URL = 'https://cinqdecoeur.fr';
export const SITE_NAME = 'Cinq de Cœur';

/** Photo shown when a page is shared: 1200×628 JPEG of assets/meta. */
export interface SeoImage {
  file: string;
  alt: string;
}

export const DEFAULT_SEO_IMAGE: SeoImage = {
  file: 'landscape.jpg',
  alt: "Brosse, serviettes, flacon d'huile et fleurs séchées sur des plateaux en bois",
};

export interface SeoPage {
  title: string;
  description: string;
  /** Short name, used by the breadcrumb of the structured data. */
  label: string;
  /** Care presented by the page (id of healthcare.json). */
  careId?: number;
  /** DEFAULT_SEO_IMAGE when missing. */
  image?: SeoImage;
}

/**
 * Every page search engines may index, by path. A path that is not listed
 * here is marked "noindex". Keep public/sitemap.xml, public/llms.txt
 * and prerender-routes.txt in sync.
 */
export const SEO_PAGES: Record<string, SeoPage> = {
  '': {
    title: 'Magnétiseur et coupeur de feu près de Dijon | Cinq de Cœur',
    description:
      'Jean-Luc Laffuge, magnétiseur et coupeur de feu : massages et soins énergétiques à Saint-Léger-Triey, Marsannay-la-Côte et Saint-Apollinaire.',
    label: 'Accueil',
  },
  healthcare: {
    title: 'Soins énergétiques et massages : tarifs | Cinq de Cœur',
    description:
      'Soins énergétiques, massage holistique, Knap, prénatal, pierres chaudes, coupeur de feu (barrage des brûlures) : durées, tarifs et réservation.',
    label: 'Soins',
    image: {
      file: 'healthcare.jpg',
      alt: 'Pierres chaudes posées le long du dos pendant un massage',
    },
  },
  'massage/energy-therapy': {
    title: 'Soins énergétiques près de Dijon | Cinq de Cœur',
    description:
      "Qu'est-ce qu'un soin énergétique, à qui s'adresse-t-il et comment se déroule une séance avec Jean-Luc Laffuge, magnétiseur près de Dijon.",
    label: 'Soins énergétiques',
    image: {
      file: 'energy-therapy.jpg',
      alt: 'Mains posées de chaque côté de la tête pendant un soin énergétique',
    },
    careId: 1,
  },
  'massage/holistic-massage': {
    title: 'Massage holistique près de Dijon | Cinq de Cœur',
    description:
      'Le massage holistique de Jean-Luc Laffuge : déroulement, techniques, durée et tarifs à Saint-Léger-Triey et Marsannay-la-Côte, près de Dijon.',
    label: 'Massage holistique',
    image: {
      file: 'holistic-massage.jpg',
      alt: 'Mains qui massent un dos',
    },
    careId: 2,
  },
  'massage/prenatal-massage': {
    title: 'Massage prénatal près de Dijon | Cinq de Cœur',
    description:
      'Un massage doux pour les femmes enceintes, allongées sur le côté : déroulement, durée et tarifs à Saint-Léger-Triey et Marsannay-la-Côte.',
    label: 'Massage prénatal',
    image: {
      file: 'prenatal-massage.jpg',
      alt: 'Femme enceinte, les mains posées sur son ventre',
    },
    careId: 3,
  },
  'massage/head-massage': {
    title: 'Massage crânien en entreprise à Dijon | Cinq de Cœur',
    description:
      'Des micro-massages crâniens de 15 minutes pour vos équipes, dans vos locaux, autour de Dijon. Déroulement de la séance et demande de devis.',
    label: 'Micro-massage crânien en entreprise',
    image: {
      file: 'head-massage.jpg',
      alt: 'Homme en costume allongé pendant un massage crânien',
    },
    careId: 10,
  },
  'massage/coupeur-de-feu': {
    title: 'Coupeur de feu près de Dijon | Cinq de Cœur',
    description:
      'Jean-Luc Laffuge, coupeur de feu, pratique le barrage des brûlures à Saint-Léger-Triey et Marsannay-la-Côte. Déroulement, durée, tarif et précautions.',
    label: 'Coupeur de feu',
    image: {
      file: 'fire-cutter.jpg',
      alt: 'Main tendue au-dessus des flammes',
    },
    careId: 4,
  },
  office: {
    title: 'Trois cabinets autour de Dijon | Cinq de Cœur',
    description:
      'Adresses, itinéraires et soins proposés à Saint-Léger-Triey, Marsannay-la-Côte et Saint-Apollinaire. Jean-Luc Laffuge se déplace aussi en entreprise.',
    label: 'Cabinets',
    image: {
      file: 'office.jpg',
      alt: 'Table de massage et bureau dans un cabinet aux murs roses',
    },
  },
  session: {
    title: 'Comment se passe une séance ? | Cinq de Cœur',
    description:
      "De l'accueil au retour progressif, les cinq temps d'une séance de soin ou de massage, et les réponses aux questions fréquentes : tarifs, durée, lieux.",
    label: 'Comment se passe une séance',
    image: {
      file: 'session.jpg',
      alt: 'Massage du dos dans une lumière chaude',
    },
  },
  about: {
    title: 'Jean-Luc Laffuge, magnétiseur près de Dijon | Cinq de Cœur',
    description:
      "Après 36 ans dans l'agriculture et une vie de sportif, Jean-Luc Laffuge se forme aux soins énergétiques en 2019 et ouvre Cinq de Cœur en 2020.",
    label: 'Qui suis-je',
    image: {
      file: 'about.jpg',
      alt: 'Jean-Luc Laffuge, énergéticien et magnétiseur',
    },
  },
  'legal-mentions': {
    title: 'Mentions légales | Cinq de Cœur',
    description: 'Mentions légales du site Cinq de Cœur, de Jean-Luc Laffuge.',
    label: 'Mentions légales',
  },
  'privacy-policy': {
    title: 'Politique de confidentialité | Cinq de Cœur',
    description:
      'Comment le site Cinq de Cœur collecte, utilise et protège vos données personnelles.',
    label: 'Politique de confidentialité',
  },
  'cookies-policy': {
    title: 'Politique de cookies | Cinq de Cœur',
    description:
      'Les cookies utilisés par le site Cinq de Cœur et la façon de les gérer.',
    label: 'Politique de cookies',
  },
};

/** "/healthcare/?soin=3" → "healthcare", the key of SEO_PAGES. */
export function toSeoPath(url: string): string {
  return url.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
}

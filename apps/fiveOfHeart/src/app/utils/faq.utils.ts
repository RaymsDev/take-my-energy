import { Healthcare } from '../models/healthcare.model';
import { OfficeContent } from '../models/office.model';
import {
  formatDuration,
  formatStartingPrice,
  isQuote,
} from './healthcare.utils';

export interface Question {
  question: string;
  answer: string;
}

const DUO_OFFICE = 'Chez Socha';
const COMPANY = 'Entreprise';
const BURNS_CARE_ID = 4;

/** Answers are built from the data files, so prices never go out of date. */
export function createFaq(
  cares: Healthcare[],
  offices: OfficeContent[],
): Question[] {
  const inOffice = cares.filter(({ products }) => !products[COMPANY]);
  const prices = (isDuo: boolean) =>
    inOffice
      .flatMap(({ products }) => Object.entries(products))
      .filter(
        ([office, product]) =>
          (office === DUO_OFFICE) === isDuo && !isQuote(product),
      )
      .map(([, { price }]) => (typeof price === 'string' ? 0 : +price.value));
  const company = cares.find(({ products }) => products[COMPANY]);
  const burns = cares.find(({ id }) => id === BURNS_CARE_ID);
  const forChildren = cares
    .filter(({ audience }) => audience.includes('Enfants'))
    .map(({ title }) => title.toLowerCase());
  const addresses = offices.flatMap(({ address }) => address ?? []);

  return [
    {
      question: 'Combien coûte une séance ?',
      answer: `Un soin individuel coûte de ${Math.min(...prices(false))} € à ${Math.max(...prices(false))} €, selon le soin et le cabinet. Le massage en duo coûte ${Math.min(...prices(true))} €. En entreprise, le tarif est sur devis.`,
    },
    {
      question: 'Combien de temps dure un soin ?',
      answer: `De ${durationRange(cares)} minutes selon le soin choisi. En entreprise, le micro-massage crânien dure ${company?.duration.value} minutes.`,
    },
    {
      question: 'Où se trouvent les cabinets ?',
      answer: `Jean-Luc reçoit à trois adresses autour de Dijon : ${addresses.join(' ; ')}. Il se déplace aussi en entreprise.`,
    },
    ...(burns
      ? [
          {
            question: 'Jean-Luc est-il coupeur de feu ?',
            answer: `Oui. Ce soin s'appelle le barrage des brûlures : ${formatDuration(burns)}, ${formatStartingPrice(burns)}.`,
          },
        ]
      : []),
    {
      question: 'Quels soins conviennent aux enfants ?',
      answer: `${capitalize(joinWithAnd(forChildren))}. Les enfants ont 10 € de réduction, sauf sur le barrage des brûlures.`,
    },
    {
      question: 'Comment prendre rendez-vous ?',
      answer:
        'En ligne, depuis la page Soins : choisissez un soin, puis le cabinet qui vous convient. Pour une entreprise, demandez un devis par mail.',
    },
    {
      question: 'Ces soins remplacent-ils un traitement médical ?',
      answer:
        "Non. Les soins énergétiques et les massages de bien-être ne remplacent ni l'avis d'un médecin, ni un traitement en cours.",
    },
  ];
}

/** "30 à 60", without the shorter care given in companies. */
export function durationRange(cares: Healthcare[]): string {
  const durations = cares
    .filter(({ products }) => !products[COMPANY])
    .map(({ duration }) => duration.value);

  return `${Math.min(...durations)} à ${Math.max(...durations)}`;
}

function joinWithAnd(items: string[]): string {
  return items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`;
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

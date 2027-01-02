import { OFFICE_NAMES } from '../configs';
import { Healthcare, Product } from '../models/healthcare.model';

export function isQuote(product: Product): boolean {
  return typeof product.price === 'string';
}

export function formatPrice(product: Product): string {
  if (typeof product.price === 'string') {
    return product.price;
  }

  const currency =
    product.price.currency === 'EUR' ? '€' : product.price.currency;

  return `${product.price.value} ${currency}`;
}

export function formatDuration({ duration }: Healthcare): string {
  return `${duration.value} ${duration.unitText}`;
}

/** "Adultes - Enfants" reads as "adultes et enfants" in a sentence. */
export function formatAudience({ audience }: Healthcare): string {
  return audience.toLowerCase().replace(' - ', ' et ');
}

/** "60 min, adultes et enfants. 65 € à Saint-Léger-Triey, 70 € à…" */
export function formatCareFacts(care: Healthcare): string {
  const prices = Object.entries(care.products).map(([office, product]) =>
    isQuote(product)
      ? `${formatPrice(product)}, dans vos locaux`
      : `${formatPrice(product)} à ${OFFICE_NAMES[office]}`,
  );

  return `${formatDuration(care)}, ${formatAudience(care)}. ${prices.join(', ')}.`;
}

/** Lowest price across offices, prefixed with "dès" when prices differ. */
export function formatStartingPrice({ products }: Healthcare): string {
  const sorted = Object.values(products).sort((a, b) => amount(a) - amount(b));
  const hasSeveralPrices =
    new Set(sorted.map((product) => formatPrice(product))).size > 1;

  return `${hasSeveralPrices ? 'dès ' : ''}${formatPrice(sorted[0])}`;
}

function amount({ price }: Product): number {
  return typeof price === 'string' ? Infinity : Number(price.value);
}

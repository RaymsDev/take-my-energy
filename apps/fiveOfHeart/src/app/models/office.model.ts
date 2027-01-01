export interface OfficeContent {
  id: string;
  title: string;
  address?: string;
  /** Matches the office keys of healthcare.json; absent for on-site care. */
  officeFilter?: string;
  /** How to show the first two photos; only the first one when absent. */
  photoLayout?: 'side' | 'stacked';
  blocks?: {
    image: string;
    alt: string;
    descriptions: string[];
  }[];
}

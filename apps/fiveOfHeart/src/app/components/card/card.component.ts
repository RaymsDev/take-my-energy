import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OFFICE_NAMES } from '../../configs';
import { Healthcare } from '../../models/healthcare.model';
import { AnalyticsService } from '../../services';
import { goToContact } from '../../utils/contact.utils';
import {
  formatAudience,
  formatDuration,
  formatPrice,
  isQuote,
} from '../../utils/healthcare.utils';

interface BookingOption {
  office: string;
  place: string;
  price: string;
  /** Absent when the care is on quote. */
  url?: string;
}

/** Everything about one care: photo, description, prices and booking. */
@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  providers: [AnalyticsService],
})
export class CardComponent {
  private readonly analyticsService = inject(AnalyticsService);

  @Input({ required: true }) healthcareItem!: Healthcare;
  @Input() selectedOffice = '';
  /** Route of the dedicated page, for the cares that have one. */
  @Input() detailsRoute?: string;

  readonly askQuote = goToContact;

  get bookingOptions(): BookingOption[] {
    return Object.entries(this.healthcareItem.products)
      .filter(
        ([office]) => !this.selectedOffice || office === this.selectedOffice,
      )
      .map(([office, product]) => ({
        office,
        place: OFFICE_NAMES[office] ?? office,
        price: formatPrice(product),
        url: isQuote(product) ? undefined : product.bookingUrl,
      }));
  }

  get audience(): string {
    return formatAudience(this.healthcareItem);
  }

  get duration(): string {
    return formatDuration(this.healthcareItem);
  }

  onBookingClick(): void {
    this.analyticsService.trackEvent('booking', 'healthcare-page');
  }
}

import {
  afterNextRender,
  ChangeDetectorRef,
  Component,
  inject,
  Injector,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { OFFICE_NAMES } from '../../configs';
import { Healthcare } from '../../models/healthcare.model';
import { OfficeContent } from '../../models/office.model';
import { AnalyticsService } from '../../services';
import { HealthcareService } from '../../services/healthcare.service';
import { OfficesService } from '../../services/offices.service';
import { goToContact } from '../../utils/contact.utils';
import { formatPrice, isQuote } from '../../utils/healthcare.utils';
import { FilterComponent } from '../healthcare-page/components/filter/filter.component';

interface Place extends Pick<
  OfficeContent,
  'title' | 'address' | 'photoLayout'
> {
  /** Office key of healthcare.json. */
  id: string;
  label: string;
  description?: string;
  photos: { image: string; alt: string }[];
  offer: string;
  cares: { id: number; title: string; price: string; url?: string }[];
}

@Component({
  selector: 'app-office-page',
  templateUrl: './office-page.component.html',
  styleUrls: ['./office-page.component.scss'],
  imports: [FilterComponent],
  providers: [AnalyticsService],
})
export class OfficePageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly analyticsService = inject(AnalyticsService);

  places: Place[] = [];
  selected = Object.keys(OFFICE_NAMES)[0];
  readonly askQuote = goToContact;

  constructor() {
    const changeDetector = inject(ChangeDetectorRef);
    const injector = inject(Injector);

    forkJoin([
      inject(OfficesService).getMassageHomeContent(),
      inject(HealthcareService).getHealthcareContent(),
    ]).subscribe(([offices, cares]) => {
      this.places = offices.map((office) => toPlace(office, cares));
      changeDetector.markForCheck();

      // The page is prerendered without query params: apply them once hydrated.
      afterNextRender(
        () => {
          const place = this.route.snapshot.queryParamMap.get('lieu') ?? '';
          if (OFFICE_NAMES[place]) this.selected = place;
          changeDetector.markForCheck();
        },
        { injector },
      );
    });
  }

  directionsUrl(address: string): string {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  }

  onBookingClick(): void {
    this.analyticsService.trackEvent('booking', 'office-page');
  }
}

function toPlace(office: OfficeContent, allCares: Healthcare[]): Place {
  const id = office.officeFilter ?? 'Entreprise';
  const blocks = office.blocks ?? [];
  const cares = allCares
    .filter(({ products }) => products[id])
    .map((care) => ({
      id: care.id,
      title: care.title,
      price: formatPrice(care.products[id]),
      url: isQuote(care.products[id])
        ? undefined
        : care.products[id].bookingUrl,
    }));

  return {
    id,
    label: OFFICE_NAMES[id],
    title: office.title,
    address: office.address,
    photoLayout: office.photoLayout,
    description: blocks[0]?.descriptions[0],
    photos: blocks.slice(0, office.photoLayout ? 2 : 1),
    offer:
      cares.length > 1 ? `${cares.length} soins ici` : 'Le soin proposé ici',
    cares,
  };
}

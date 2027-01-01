import {
  afterNextRender,
  ChangeDetectorRef,
  Component,
  inject,
  Injector,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { OFFICE_NAMES } from '../../configs';
import { Healthcare } from '../../models/healthcare.model';
import { HealthcareService } from '../../services/healthcare.service';
import { MassageHomeService } from '../../services/massages-home.service';
import { FilterComponent } from './components/filter/filter.component';
import { ListComponent } from './components/list/list.component';

@Component({
  selector: 'app-healthcare-page',
  imports: [ListComponent, FilterComponent],
  templateUrl: './healthcare-page.component.html',
  styleUrls: ['./healthcare-page.component.scss'],
  providers: [HealthcareService, MassageHomeService],
})
export class HealthcarePageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly injector = inject(Injector);

  healthcareData: Healthcare[] = [];
  filteredHealthcareData: Healthcare[] = [];
  /** Dedicated page of a care, by care id. */
  detailsRoutes: Record<number, string> = {};
  selectedOffice = '';

  readonly offices = [
    { id: '', label: 'Tous les lieux' },
    ...Object.entries(OFFICE_NAMES).map(([id, label]) => ({ id, label })),
  ];

  @ViewChild(ListComponent) list!: ListComponent;

  constructor() {
    forkJoin([
      inject(HealthcareService).getHealthcareContent(),
      inject(MassageHomeService).getMassageHomeContent(),
    ]).subscribe(([cares, pages]) => {
      this.healthcareData = cares;
      this.filteredHealthcareData = cares;
      this.detailsRoutes = Object.fromEntries(
        pages.map(({ healthcareId, route }) => [healthcareId, route]),
      );
      this.changeDetector.markForCheck();

      // The page is prerendered without query params: apply them once hydrated.
      afterNextRender(() => this.applyQueryParams(), {
        injector: this.injector,
      });
    });
  }

  filterByOffice(office: string): void {
    this.selectedOffice = office;
    this.filteredHealthcareData = this.healthcareData.filter(
      ({ products }) => !office || products[office],
    );
  }

  get resultLabel(): string {
    const count = this.filteredHealthcareData.length;
    return `${count} soin${count > 1 ? 's' : ''} proposé${count > 1 ? 's' : ''}`;
  }

  private applyQueryParams(): void {
    const params = this.route.snapshot.queryParamMap;
    const office = params.get('cabinet') ?? '';
    const care = Number(params.get('soin'));

    if (OFFICE_NAMES[office]) this.filterByOffice(office);
    if (care) {
      this.list.show(care);
      if (window.innerWidth <= 900) {
        document
          .getElementById(`soin-${care}`)
          ?.scrollIntoView({ block: 'start' });
      }
    }
    this.changeDetector.markForCheck();
  }
}

import {
  afterNextRender,
  ChangeDetectorRef,
  Component,
  inject,
  Input,
} from '@angular/core';
import { CardComponent } from '../../../../components/card/card.component';
import { SlidingPillDirective } from '../../../../directives/sliding-pill.directive';
import {
  Healthcare,
  HealthcareCategory,
} from '../../../../models/healthcare.model';
import {
  formatDuration,
  formatPrice,
  formatStartingPrice,
} from '../../../../utils/healthcare.utils';

const GROUPS: { category: HealthcareCategory; title: string }[] = [
  { category: 'massage', title: 'Les massages' },
  { category: 'energy', title: 'Énergie et traditions' },
  { category: 'occasion', title: 'Pour une occasion' },
];

/**
 * The menu of cares. Wide screens show the selected one next to the list;
 * small screens unfold it under its own row.
 */
@Component({
  selector: 'app-list',
  imports: [CardComponent, SlidingPillDirective],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  @Input() selectedOffice = '';
  @Input() detailsRoutes: Record<number, string> = {};

  groups: { category: string; title: string; items: Healthcare[] }[] = [];
  selected?: Healthcare;
  openId?: number;
  isNarrow = false;
  readonly duration = formatDuration;

  @Input() set healthcareItems(cares: Healthcare[]) {
    this.groups = GROUPS.map((group) => ({
      ...group,
      items: cares.filter(({ category }) => category === group.category),
    })).filter(({ items }) => items.length > 0);

    const shown = this.groups.flatMap(({ items }) => items);
    this.selected =
      shown.find(({ id }) => id === this.selected?.id) ?? shown[0];
  }

  constructor() {
    const changeDetector = inject(ChangeDetectorRef);

    afterNextRender(() => {
      const narrow = window.matchMedia('(max-width: 900px)');
      const update = () => {
        this.isNarrow = narrow.matches;
        changeDetector.markForCheck();
      };
      narrow.addEventListener('change', update);
      update();
    });
  }

  select(care: Healthcare): void {
    this.selected = care;
    this.openId = this.openId === care.id ? undefined : care.id;
  }

  /** Opens a care from a link and brings its row on screen. */
  show(id: number): void {
    const care = this.groups
      .flatMap(({ items }) => items)
      .find((item) => item.id === id);
    if (!care) return;

    this.selected = care;
    this.openId = id;
  }

  price(care: Healthcare): string {
    return this.selectedOffice
      ? formatPrice(care.products[this.selectedOffice])
      : formatStartingPrice(care);
  }
}

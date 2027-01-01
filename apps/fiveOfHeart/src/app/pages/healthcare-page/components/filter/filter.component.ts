import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SlidingPillDirective } from '../../../../directives/sliding-pill.directive';

/** One choice among a few places, with a highlight sliding between them. */
@Component({
  selector: 'app-filter',
  imports: [SlidingPillDirective],
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
})
export class FilterComponent {
  @Input() offices: { id: string; label: string }[] = [];
  @Input() selectedOfficeId = '';
  @Output() filter = new EventEmitter<string>();
}

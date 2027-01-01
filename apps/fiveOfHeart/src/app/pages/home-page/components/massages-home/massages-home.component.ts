import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../../../directives/reveal.directive';
import { Healthcare } from '../../../../models/healthcare.model';
import { HealthcareService } from '../../../../services/healthcare.service';
import {
  formatDuration,
  formatStartingPrice,
} from '../../../../utils/healthcare.utils';

/** Cares shown on the home page, from left to right. */
const FEATURED_IDS = [1, 8, 3, 5, 9];

@Component({
  selector: 'app-massages-home',
  imports: [RouterLink, RevealDirective],
  templateUrl: './massages-home.component.html',
  styleUrl: './massages-home.component.scss',
})
export class MassagesHomeComponent implements OnInit {
  private readonly healthcareService = inject(HealthcareService);

  cares: (Healthcare & { info: string })[] = [];

  ngOnInit(): void {
    this.healthcareService.getHealthcareContent().subscribe((cares) => {
      this.cares = FEATURED_IDS.flatMap((id) =>
        cares.filter((care) => care.id === id),
      ).map((care) => ({
        ...care,
        info: `${formatDuration(care)}, ${formatStartingPrice(care)}`,
      }));
    });
  }
}

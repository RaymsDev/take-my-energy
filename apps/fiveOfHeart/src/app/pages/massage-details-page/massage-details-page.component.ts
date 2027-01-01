import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { SEO_PAGES } from '../../configs';
import { RevealDirective } from '../../directives/reveal.directive';
import { MassageContent } from '../../models/massages.model';
import { HealthcareService } from '../../services/healthcare.service';
import { MassageService } from '../../services/massage.service';
import { formatCareFacts } from '../../utils/healthcare.utils';

@Component({
  selector: 'app-massage-details-page',
  templateUrl: './massage-details-page.component.html',
  styleUrls: ['./massage-details-page.component.scss'],
  imports: [RouterLink, RevealDirective],
  providers: [MassageService],
})
export class MassageDetailsPageComponent implements OnInit {
  content?: MassageContent;
  /** Duration, audience and price in each office. */
  facts = '';
  otherPages: { url: string; label: string }[] = [];
  notFound = false;
  careId?: number;

  constructor(
    private massageService: MassageService,
    private healthcareService: HealthcareService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const type = params.get('type');
      if (type) {
        this.loadContent(type);
      }
    });
  }

  loadContent(type: string): void {
    const careId = SEO_PAGES[`massage/${type}`]?.careId;
    this.careId = careId;

    this.otherPages = Object.entries(SEO_PAGES)
      .filter(([, page]) => page.careId && page.careId !== careId)
      .map(([path, { label }]) => ({ url: `/${path}`, label }));

    forkJoin([
      this.massageService.getMassageContent(type),
      this.healthcareService.getHealthcareContent(),
    ]).subscribe(([content, cares]) => {
      const care = cares.find(({ id }) => id === careId);
      this.content = content;
      this.facts = care ? formatCareFacts(care) : '';
      this.notFound = !content;
    });
  }
}

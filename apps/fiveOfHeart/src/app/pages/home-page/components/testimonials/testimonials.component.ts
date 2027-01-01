import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { SITE_CONFIG } from '../../../../configs';
import { RevealDirective } from '../../../../directives/reveal.directive';
import { Review } from '../../../../models/review.model';

@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss'],
})
export class TestimonialsComponent implements OnInit {
  private readonly http = inject(HttpClient);

  readonly reviewsUrl = SITE_CONFIG['GOOGLE'];
  /** Google listing figures, updated by hand (January 2027). */
  readonly rating = '4,9';
  readonly total = 195;
  reviews: Review[] = [];

  ngOnInit(): void {
    this.http
      .get<Review[]>('data/testimonials.json')
      .subscribe((reviews) => (this.reviews = reviews));
  }
}

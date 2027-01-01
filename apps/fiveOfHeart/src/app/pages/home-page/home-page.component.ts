import { Component } from '@angular/core';
import { MainBannerComponent } from '../../components/main-banner/main-banner.component';
import { SessionStepsComponent } from '../../components/session-steps/session-steps.component';
import { HealthcareComponent } from '../../containers/healthcare/healthcare.component';
import { AboutComponent } from './components/about/about.component';
import { PlacesComponent } from './components/places/places.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';

@Component({
  selector: 'app-home-page',
  imports: [
    AboutComponent,
    TestimonialsComponent,
    HealthcareComponent,
    MainBannerComponent,
    PlacesComponent,
    SessionStepsComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {}

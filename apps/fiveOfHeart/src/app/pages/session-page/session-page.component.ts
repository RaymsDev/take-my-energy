import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { SessionStepsComponent } from '../../components/session-steps/session-steps.component';
import { SITE_CONFIG } from '../../configs';
import { RevealDirective } from '../../directives/reveal.directive';
import { HealthcareService } from '../../services/healthcare.service';
import { OfficesService } from '../../services/offices.service';
import { createFaq, durationRange, Question } from '../../utils/faq.utils';

@Component({
  selector: 'app-session-page',
  imports: [SessionStepsComponent, RevealDirective],
  templateUrl: './session-page.component.html',
  styleUrl: './session-page.component.scss',
})
export class SessionPageComponent {
  public bookingUrl: string = SITE_CONFIG['BOOKING'];
  questions: Question[] = [];
  duration = '';

  constructor() {
    const changeDetector = inject(ChangeDetectorRef);

    forkJoin([
      inject(HealthcareService).getHealthcareContent(),
      inject(OfficesService).getMassageHomeContent(),
    ]).subscribe(([cares, offices]) => {
      this.duration = `${durationRange(cares)} min`;
      this.questions = createFaq(cares, offices);
      changeDetector.markForCheck();
    });
  }
}

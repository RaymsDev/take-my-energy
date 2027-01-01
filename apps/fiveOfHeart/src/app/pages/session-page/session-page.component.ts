import { Component } from '@angular/core';
import { SessionStepsComponent } from '../../components/session-steps/session-steps.component';
import { SITE_CONFIG } from '../../configs';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-session-page',
  imports: [SessionStepsComponent, RevealDirective],
  templateUrl: './session-page.component.html',
  styleUrl: './session-page.component.scss',
})
export class SessionPageComponent {
  public bookingUrl: string = SITE_CONFIG['BOOKING'];
}

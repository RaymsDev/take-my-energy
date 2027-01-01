import { Component } from '@angular/core';
import { CONTACT } from '../../../../configs';

@Component({
  selector: 'app-introduction',
  imports: [],
  templateUrl: './introduction.component.html',
  styleUrl: './introduction.component.scss',
})
export class IntroductionComponent {
  readonly contact = CONTACT;
}

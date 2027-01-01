import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../../../directives/reveal.directive';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  /** Split into words: they light up one after the other while scrolling. */
  readonly statement =
    "Agriculteur, sportif de haut niveau, père de famille. En 2020, j'ai ouvert Cinq de Cœur pour partager ma capacité naturelle à apporter bien-être et équilibre.".split(
      ' ',
    );
}

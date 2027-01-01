import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-session-steps',
  imports: [RevealDirective],
  templateUrl: './session-steps.component.html',
  styleUrl: './session-steps.component.scss',
})
export class SessionStepsComponent {
  readonly steps = [
    {
      title: "Temps d'accueil",
      text: 'Un échange pour faire le point sur vos besoins et vos ressentis du moment, et pour créer un espace de confiance mutuelle.',
    },
    {
      title: 'Préparation',
      text: "Une phase pour vous recentrer et vous mettre dans de bonnes conditions, en vous ancrant dans l'instant présent.",
    },
    {
      title: 'Pratique du soin',
      text: 'Des techniques adaptées à vos besoins, dans le respect de vos préférences et de vos limites.',
    },
    {
      title: "Temps d'intégration",
      text: 'Un moment de repos ou de méditation pour assimiler les bienfaits du soin et prolonger son effet.',
    },
    {
      title: 'Retour progressif',
      text: 'Un temps de transition pour vous reconnecter à votre quotidien tout en conservant les bienfaits du soin.',
    },
  ];
}

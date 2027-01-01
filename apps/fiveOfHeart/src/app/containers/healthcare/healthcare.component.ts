import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../directives/reveal.directive';
import { MassagesHomeComponent } from '../../pages/home-page/components/massages-home/massages-home.component';

@Component({
  selector: 'app-healthcare-page',
  imports: [RouterLink, MassagesHomeComponent, RevealDirective],
  templateUrl: './healthcare.component.html',
  styleUrl: './healthcare.component.scss',
})
export class HealthcareComponent {}

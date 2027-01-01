import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OFFICE_NAMES } from '../../../../configs';
import { RevealDirective } from '../../../../directives/reveal.directive';
import { OfficesService } from '../../../../services/offices.service';

interface Place {
  key: string;
  name: string;
  address: string;
  image?: string;
}

@Component({
  selector: 'app-places',
  imports: [RouterLink, RevealDirective],
  templateUrl: './places.component.html',
  styleUrl: './places.component.scss',
})
export class PlacesComponent implements OnInit {
  private readonly officesService = inject(OfficesService);

  places: Place[] = [];

  ngOnInit(): void {
    this.officesService.getMassageHomeContent().subscribe((offices) => {
      this.places = offices.flatMap(({ officeFilter: key, address, blocks }) =>
        key && address
          ? [
              {
                key,
                address,
                name: OFFICE_NAMES[key],
                image: blocks?.[0]?.image,
              },
            ]
          : [],
      );
    });
  }
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RecaptchaModule } from 'ng-recaptcha-2';
import { CONTACT, SITE_CONFIG } from '../../configs';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, RecaptchaModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly contact = CONTACT;
  readonly siteKey = SITE_CONFIG['RECAPTCHA_SITE_KEY_TEST'];
  readonly address = SITE_CONFIG['ADDRESS'];
  readonly mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(this.address)}`;
  readonly socialLinks = [
    { label: 'Facebook', url: SITE_CONFIG['FACEBOOK'] },
    { label: 'LinkedIn', url: SITE_CONFIG['LINKEDIN'] },
    { label: 'Réservation', url: SITE_CONFIG['BOOKING'] },
  ];
  readonly otherLinks = [
    { label: 'Comment se passe une séance', url: '/session' },
    { label: 'Mentions légales', url: '/legal-mentions' },
    { label: 'Politique de confidentialité', url: '/privacy-policy' },
    { label: 'Politique de cookies', url: '/cookies-policy' },
  ];
  readonly currentYear = new Date().getFullYear();
  isVerified = false;

  onCaptchaResolved(response: string | null): void {
    if (response) this.isVerified = true;
  }
}

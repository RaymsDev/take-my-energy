import { SITE_CONFIG } from './site-config.constants';

const phone = atob(SITE_CONFIG['PHONE']);
const email = atob(SITE_CONFIG['EMAIL']);

/** Only for the footer, which shows it once the captcha is solved. */
export const CONTACT = {
  phoneHref: `tel:${phone.replace(/\s/g, '')}`,
  phoneLabel: phone.replace('+33 ', '0'),
  email,
  emailHref: `mailto:${email}`,
};

import {
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  withViewTransitions,
} from '@angular/router';
import {
  provideGoogleAnalytics,
  provideGoogleAnalyticsRouter,
} from '@hakimio/ngx-google-analytics';
import { authInterceptorFn } from './interceptors/auth.interceptor';
import { routes } from './app.routes';
import { SITE_CONFIG } from './configs';

function pagePath(route: ActivatedRouteSnapshot): string {
  const path = route.url.map(({ path }) => path).join('/');
  return route.firstChild ? `${path}/${pagePath(route.firstChild)}` : path;
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition, from, to }) => {
          // Only the query params changed: the page animates itself.
          if (pagePath(from) === pagePath(to)) transition.skipTransition();
        },
      }),
    ),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(), withInterceptors([authInterceptorFn])),
    provideGoogleAnalytics(SITE_CONFIG['GOOGLE_ANALYTICS_TAG']),
    provideGoogleAnalyticsRouter(),
  ],
};

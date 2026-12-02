import { DOCUMENT, isPlatformBrowser, ViewportScroller } from '@angular/common';
import {
  ApplicationConfig,
  inject,
  PLATFORM_ID,
  provideBrowserGlobalErrorListeners,
  provideEnvironmentInitializer,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';
import {
  NavigationEnd,
  provideRouter,
  Router,
  Scroll,
  withInMemoryScrolling,
} from '@angular/router';
import { routes } from './app.routes';

const STICKY_HEADER_FALLBACK_HEIGHT = 77;
const INSTANT_SCROLL_OPTIONS = { behavior: 'instant' as ScrollBehavior };

function resolveAnchorScrollOffset(doc: Document): [number, number] {
  const headerHeight =
    doc.querySelector<HTMLElement>('.site-header')?.getBoundingClientRect().height ?? 0;
  const svcEl = doc.querySelector<HTMLElement>('.svc-detail');
  const computedMargin = svcEl
    ? Number.parseFloat(doc.defaultView?.getComputedStyle(svcEl).scrollMarginTop ?? '')
    : Number.NaN;
  if (Number.isFinite(computedMargin) && computedMargin > headerHeight) {
    return [0, Math.round(computedMargin)];
  }
  const rootFontSize =
    Number.parseFloat(doc.defaultView?.getComputedStyle(doc.documentElement).fontSize ?? '') || 16;
  return [0, Math.round((headerHeight || STICKY_HEADER_FALLBACK_HEIGHT) + rootFontSize)];
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'top' }),
    ),
    provideClientHydration(withIncrementalHydration()),
    provideEnvironmentInitializer(() => {
      if (!isPlatformBrowser(inject(PLATFORM_ID))) {
        return;
      }
      const doc = inject(DOCUMENT);
      const router = inject(Router);
      const viewportScroller = inject(ViewportScroller);
      viewportScroller.setOffset(() => resolveAnchorScrollOffset(doc));

      // Keep top-of-page route transitions instant despite html { scroll-behavior: smooth }.
      router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
        if (event instanceof NavigationEnd && !router.parseUrl(event.urlAfterRedirects).fragment) {
          viewportScroller.scrollToPosition([0, 0], INSTANT_SCROLL_OPTIONS);
        } else if (event instanceof Scroll && !event.anchor) {
          viewportScroller.scrollToPosition([0, 0], INSTANT_SCROLL_OPTIONS);
        }
      });
    }),
  ],
};

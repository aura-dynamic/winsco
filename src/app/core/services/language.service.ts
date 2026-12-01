import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export type Lang = 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);

  readonly lang = signal<Lang>('en');
  readonly currentPath = signal<string>('/');
  readonly dir = computed<'ltr' | 'rtl'>(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly isRtl = computed(() => this.lang() === 'ar');

  constructor() {
    this.syncFromUrl(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.syncFromUrl(e.urlAfterRedirects));
  }

  private syncFromUrl(url: string): void {
    const clean = url.split('?')[0].split('#')[0];
    this.currentPath.set(clean);
    const next: Lang = clean.startsWith('/ar') ? 'ar' : 'en';
    this.lang.set(next);
    const html = this.document.documentElement;
    html.lang = next;
    html.dir = next === 'ar' ? 'rtl' : 'ltr';
  }

  alternateUrl(targetLang: Lang): string {
    const withoutLang = this.currentPath().replace(/^\/(en|ar)(\/|$)/, '/');
    return `/${targetLang}${withoutLang === '/' ? '/' : withoutLang}`;
  }
}

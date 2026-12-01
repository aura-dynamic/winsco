import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { LAYOUT_CONTENT } from '../../../i18n/layout.data';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LanguageSwitcherComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="site-header" (keydown.escape)="menuOpen.set(false)">
      <div class="container header-inner">
        <a class="brand" [routerLink]="['/', lang()]" aria-label="WINSCO">
          <img
            src="assets/img/logo.webp"
            alt="WINSCO (Worthy Inspection Company)"
            width="640"
            height="649"
          />
        </a>
        <nav id="primary-nav" class="main-nav" [class.is-open]="menuOpen()" aria-label="Main">
          <ul>
            @for (item of content().nav; track item.slug) {
              <li>
                <a
                  [routerLink]="item.slug ? ['/', lang(), item.slug] : ['/', lang()]"
                  routerLinkActive="active"
                  #rla="routerLinkActive"
                  [routerLinkActiveOptions]="{ exact: !!item.exact }"
                  [attr.aria-current]="rla.isActive ? 'page' : null"
                  (click)="menuOpen.set(false)"
                >
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
        </nav>
        <div class="header-actions">
          <app-language-switcher />
          <a class="btn btn--accent" [routerLink]="['/', lang(), 'contact']">
            {{ content().contactCta }}
          </a>
          <button
            type="button"
            class="nav-toggle"
            aria-label="Menu"
            aria-controls="primary-nav"
            [attr.aria-expanded]="menuOpen()"
            (click)="menuOpen.set(!menuOpen())"
          >
            <span></span>
          </button>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  private readonly langService = inject(LanguageService);
  readonly lang = this.langService.lang;
  readonly content = computed(() => LAYOUT_CONTENT[this.lang()]);
  readonly menuOpen = signal(false);
}

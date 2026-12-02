import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { LAYOUT_CONTENT } from '../../../i18n/layout.data';
import { ChannelIconComponent } from '../channel-icon/channel-icon.component';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LanguageSwitcherComponent, ChannelIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">
              <img
                src="assets/img/logo.webp"
                alt="WINSCO (Worthy Inspection Company)"
                width="640"
                height="649"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p class="footer-desc">{{ content().footerDesc }}</p>
          </div>
          <div>
            <h3>{{ content().companyHeading }}</h3>
            <ul>
              @for (item of content().nav; track item.slug) {
                <li>
                  <a [routerLink]="item.slug ? ['/', lang(), item.slug] : ['/', lang()]">
                    {{ item.label }}
                  </a>
                </li>
              }
            </ul>
          </div>
          <div>
            <h3>{{ content().servicesHeading }}</h3>
            <ul>
              @for (svc of content().servicesLinks; track svc.fragment) {
                <li>
                  <a [routerLink]="['/', lang(), 'services']" [fragment]="svc.fragment">
                    {{ svc.label }}
                  </a>
                </li>
              }
            </ul>
          </div>
          <div>
            <h3>{{ content().contactHeading }}</h3>
            <ul class="footer-contact">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
                </svg>
                <a href="tel:+218911111017" dir="ltr">+218 91 111 10 17</a>
              </li>
              <li>
                <app-channel-icon name="whatsapp" />
                <a
                  href="https://wa.me/218915006777"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ content().whatsappLabel }}: <span dir="ltr">+218 91 500 6777</span>
                </a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m2 7 10 6 10-6" />
                </svg>
                <a href="mailto:winsco.infos@winsco.ly">winsco.infos@winsco.ly</a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{{ content().address }}</span>
              </li>
              <li>
                <app-channel-icon name="facebook" />
                <a
                  href="https://www.facebook.com/winsco.inspection"
                  target="_blank"
                  rel="noopener noreferrer"
                  [attr.aria-label]="content().facebookAria"
                >
                  {{ content().facebookLabel }}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-bottom__legal">
            <span>© {{ year }} {{ content().copyright }}</span>
            <span class="footer-credit">
              {{ content().developedByPrefix }}
              <a
                href="https://auradynamic.tn/"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-credit__link"
                [attr.lang]="lang() === 'ar' ? 'en' : null"
                [attr.dir]="lang() === 'ar' ? 'ltr' : null"
              >Aura Dynamic</a>
            </span>
          </div>
          <app-language-switcher />
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  private readonly langService = inject(LanguageService);
  readonly lang = this.langService.lang;
  readonly content = computed(() => LAYOUT_CONTENT[this.lang()]);
  readonly year = new Date().getFullYear();
}

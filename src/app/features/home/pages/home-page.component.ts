import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';
import { SeoService } from '../../../core/seo/seo.service';
import { HOME_CONTENT } from '../../../i18n/home.data';
import { CtaBandComponent } from '../../../shared/components/cta-band/cta-band.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, CtaBandComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <div class="hero__media">
        <picture>
          <source
            type="image/avif"
            srcset="
              assets/images/hero-platform-480.avif 480w,
              assets/images/hero-platform-768.avif 768w,
              assets/images/hero-platform.avif 1376w
            "
            sizes="100vw"
          />
          <img
            [src]="c().hero.imgSrc"
            srcset="
              assets/images/hero-platform-480.webp 480w,
              assets/images/hero-platform-768.webp 768w,
              assets/images/hero-platform.webp 1376w
            "
            sizes="100vw"
            width="1376"
            height="768"
            loading="eager"
            decoding="sync"
            [alt]="c().hero.imgAlt"
            fetchpriority="high"
          />
        </picture>
      </div>
      <div class="container hero__content">
        <p class="eyebrow">{{ c().hero.eyebrow }}</p>
        <h1>
          {{ c().hero.titleLine1 }}<br /><span class="accent">{{ c().hero.titleAccent }}</span>
        </h1>
        <p class="hero__sub">{{ c().hero.sub }}</p>
        <div class="hero__actions">
          <a class="btn btn--accent" [routerLink]="['/', lang(), 'services']">
            {{ c().hero.primaryCta }}
          </a>
          <a class="btn btn--ghost" [routerLink]="['/', lang(), 'contact']">
            {{ c().hero.secondaryCta }}
          </a>
        </div>
      </div>
      <div class="hero__panel">
        <div class="container hero__panel-grid">
          @for (item of c().hero.panel; track item.small) {
            <div class="hero__panel-item">
              <small>{{ item.small }}</small>
              <strong>{{ item.strong }}</strong><br />
              <span style="font-size:.8125rem;color:#9FB0BC">{{ item.desc }}</span>
            </div>
          }
        </div>
      </div>
    </section>

    @defer (on immediate; hydrate on viewport) {
    <section class="section">
      <div class="container split">
        <div class="split__body">
          <p class="eyebrow">{{ c().about.eyebrow }}</p>
          <h2>{{ c().about.title }}</h2>
          @for (p of c().about.paragraphs; track p) {
            <p>{{ p }}</p>
          }
          <blockquote class="pull-quote">
            {{ c().about.quote }}
            <cite>{{ c().about.cite }}</cite>
          </blockquote>
          <a class="text-link" [routerLink]="['/', lang(), 'about']">
            {{ c().about.linkLabel }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <div class="split__media">
          <picture>
            <source
              type="image/avif"
              srcset="
                assets/images/rig-inspection-480.avif 480w,
                assets/images/rig-inspection-800.avif 800w,
                assets/images/rig-inspection.avif 1200w
              "
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <img
              class="split__img--rig"
              [src]="c().about.imgSrc"
              srcset="
                assets/images/rig-inspection-480.webp 480w,
                assets/images/rig-inspection-800.webp 800w,
                assets/images/rig-inspection.webp 1200w
              "
              sizes="(max-width: 1024px) 100vw, 45vw"
              [alt]="c().about.imgAlt"
              width="1200"
              height="896"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div class="split__caption">
            <strong>{{ c().about.captionTitle }}</strong>{{ c().about.captionSub }}
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">{{ c().servicesOverview.eyebrow }}</p>
          <h2>{{ c().servicesOverview.title }}</h2>
          <p class="lede">{{ c().servicesOverview.lede }}</p>
        </div>
        <div class="cats">
          <a class="cat-feature" [routerLink]="['/', lang(), 'services']">
            <picture>
              <source
                type="image/avif"
                srcset="
                  assets/images/inspection-service-480.avif 480w,
                  assets/images/inspection-service-800.avif 800w,
                  assets/images/inspection-service.avif 1200w
                "
                sizes="(max-width: 1024px) 100vw, 56vw"
              />
              <img
                [src]="c().servicesOverview.feature.imgSrc"
                srcset="
                  assets/images/inspection-service-480.webp 480w,
                  assets/images/inspection-service-800.webp 800w,
                  assets/images/inspection-service.webp 1200w
                "
                sizes="(max-width: 1024px) 100vw, 56vw"
                [alt]="c().servicesOverview.feature.imgAlt"
                width="1200"
                height="896"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div class="cat-feature__body">
              <h3>{{ c().servicesOverview.feature.title }}</h3>
              <p>{{ c().servicesOverview.feature.desc }}</p>
              <span class="text-link" style="color:#fff">
                {{ c().servicesOverview.feature.cta }}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </a>
          <div class="cat-stack">
            @for (card of c().servicesOverview.cards; track card.fragment) {
              <a class="cat-card" [routerLink]="['/', lang(), 'services']" [fragment]="card.fragment">
                <h3>{{ card.title }}</h3>
                <p>{{ card.desc }}</p>
                <span class="text-link" style="margin-top:12px">
                  {{ card.cta }}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            }
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div
          class="section-head"
          style="display:flex;justify-content:space-between;align-items:flex-end;gap:2rem;max-width:none"
        >
          <div style="max-width:640px">
            <p class="eyebrow">{{ c().catalogue.eyebrow }}</p>
            <h2>{{ c().catalogue.title }}</h2>
          </div>
          <a class="text-link" [routerLink]="['/', lang(), 'services']">
            {{ c().catalogue.viewAll }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <div class="svc-index">
          @for (item of c().catalogue.items; track item.num) {
            <a class="svc-row" [routerLink]="['/', lang(), 'services']" [fragment]="item.fragment">
              <span class="svc-row__num">{{ item.num }}</span>
              <span class="svc-row__title">{{ item.title }}</span>
              @if (item.std) {
                <span class="svc-row__std">{{ item.std }}</span>
              } @else {
                <span class="svc-row__std" style="visibility:hidden">—</span>
              }
              <span class="svc-row__arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          }
        </div>
      </div>
    </section>

    <section class="section section--dark">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">{{ c().credentials.eyebrow }}</p>
          <h2>{{ c().credentials.title }}</h2>
          <p class="lede">{{ c().credentials.lede }}</p>
        </div>
        <div class="creds">
          @for (cred of c().credentials.items; track cred.num) {
            <div class="cred">
              <span class="cred__num">{{ cred.num }}</span>
              <span class="cred__label">{{ cred.label }}</span>
              <span class="cred__value">
                {{ cred.prefix }}<strong>{{ cred.strong }}</strong>{{ cred.suffix ?? '' }}
              </span>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">{{ c().international.eyebrow }}</p>
          <h2>{{ c().international.title }}</h2>
          <p class="lede">{{ c().international.lede }}</p>
        </div>
        <div class="regions">
          @for (region of c().international.regions; track region.name) {
            <div class="region">
              <h3>{{ region.name }}</h3>
              <ul>
                @for (country of region.countries; track country) {
                  <li>{{ country }}</li>
                }
              </ul>
            </div>
          }
        </div>
        <p class="regions-note">{{ c().international.note }}</p>
      </div>
    </section>

    <section class="section section--tint">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">{{ c().standards.eyebrow }}</p>
          <h2>{{ c().standards.title }}</h2>
          <p class="lede">{{ c().standards.lede }}</p>
        </div>
        <div class="standards">
          <div class="std-row" style="border-bottom:2px solid var(--ink)">
            <span class="std-row__code">{{ c().standards.colCode }}</span>
            <div
              class="std-row__name"
              style="font-size:.8125rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)"
            >
              {{ c().standards.colContext }}
            </div>
          </div>
          @for (row of c().standards.rows; track row.code) {
            <div class="std-row">
              <span class="std-row__code">{{ row.code }}</span>
              <div>
                <div class="std-row__name">{{ row.name }}</div>
                <div class="std-row__ctx">{{ row.ctx }}</div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <app-cta-band
      [title]="c().cta.title"
      [subtitle]="c().cta.subtitle"
      [buttonLabel]="c().cta.buttonLabel"
    />
    }
  `,
})
export class HomePageComponent {
  private readonly langService = inject(LanguageService);
  private readonly seo = inject(SeoService);

  readonly lang = this.langService.lang;
  readonly c = computed(() => HOME_CONTENT[this.lang()]);

  constructor() {
    effect(() => {
      const currentLang = this.lang();
      const content = this.c();
      this.seo.update({
        title: content.seo.title,
        description: content.seo.description,
        path: `/${currentLang}/`,
        lang: currentLang,
        preloadHero: true,
      });
    });
  }
}

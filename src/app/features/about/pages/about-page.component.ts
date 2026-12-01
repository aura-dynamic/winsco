import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../core/seo/seo.service';
import { LanguageService } from '../../../core/services/language.service';
import { ABOUT_CONTENT } from '../../../i18n/about.data';
import { CtaBandComponent } from '../../../shared/components/cta-band/cta-band.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink, CtaBandComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a [routerLink]="['/', lang()]">{{ c().hero.homeLabel }}</a>
          <span>{{ c().hero.currentLabel }}</span>
        </nav>
        <h1>{{ c().hero.title }}</h1>
        <p class="lede">{{ c().hero.lede }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container split">
        <div class="split__body">
          <p class="eyebrow">{{ c().whoWeAre.eyebrow }}</p>
          <h2 style="margin-bottom:1.5rem">{{ c().whoWeAre.title }}</h2>
          @for (p of c().whoWeAre.paragraphs; track p; let first = $first) {
            <p [style.margin-top]="first ? null : '1rem'">{{ p }}</p>
          }
          <blockquote class="pull-quote" style="margin-top:2rem">
            {{ c().whoWeAre.quote }}
            <cite>{{ c().whoWeAre.cite }}</cite>
          </blockquote>
        </div>
        <div class="split__media">
          <picture>
            <source
              type="image/avif"
              srcset="
                assets/images/about-inspection-480.avif 480w,
                assets/images/about-inspection-800.avif 800w,
                assets/images/about-inspection.avif 1264w
              "
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <img
              class="split__img--engineer"
              [src]="c().whoWeAre.imgSrc"
              srcset="
                assets/images/about-inspection-480.webp 480w,
                assets/images/about-inspection-800.webp 800w,
                assets/images/about-inspection.webp 1264w
              "
              sizes="(max-width: 1024px) 100vw, 45vw"
              [alt]="c().whoWeAre.imgAlt"
              width="1264"
              height="845"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div class="split__caption">
            <strong>{{ c().whoWeAre.captionTitle }}</strong>{{ c().whoWeAre.captionSub }}
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="container" style="max-width:840px;text-align:center">
        <p class="eyebrow" style="justify-content:center">{{ c().mission.eyebrow }}</p>
        <h2 style="font-size:clamp(1.6rem,3vw,2.3rem)">{{ c().mission.quote }}</h2>
      </div>
    </section>

    <section class="section">
      <div class="container split">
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
              [src]="c().independence.imgSrc"
              srcset="
                assets/images/rig-inspection-480.webp 480w,
                assets/images/rig-inspection-800.webp 800w,
                assets/images/rig-inspection.webp 1200w
              "
              sizes="(max-width: 1024px) 100vw, 45vw"
              [alt]="c().independence.imgAlt"
              width="1200"
              height="896"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div class="split__caption">
            <strong>{{ c().independence.captionTitle }}</strong>{{ c().independence.captionSub }}
          </div>
        </div>
        <div class="split__body">
          <p class="eyebrow">{{ c().independence.eyebrow }}</p>
          <h2 style="margin-bottom:1.5rem">{{ c().independence.title }}</h2>
          <p>{{ c().independence.text }}</p>
          <a class="text-link" [routerLink]="['/', lang(), 'services']">
            {{ c().independence.linkLabel }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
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

    <app-cta-band
      [title]="c().cta.title"
      [subtitle]="c().cta.subtitle"
      [buttonLabel]="c().cta.buttonLabel"
    />
  `,
})
export class AboutPageComponent {
  private readonly langService = inject(LanguageService);
  private readonly seo = inject(SeoService);

  readonly lang = this.langService.lang;
  readonly c = computed(() => ABOUT_CONTENT[this.lang()]);

  constructor() {
    effect(() => {
      const currentLang = this.lang();
      const content = this.c();
      this.seo.update({
        title: content.seo.title,
        description: content.seo.description,
        path: `/${currentLang}/about/`,
        lang: currentLang,
      });
    });
  }
}

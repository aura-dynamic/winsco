import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../core/seo/seo.service';
import { LanguageService } from '../../../core/services/language.service';
import { QUALITY_CONTENT } from '../../../i18n/quality.data';
import { CtaBandComponent } from '../../../shared/components/cta-band/cta-band.component';

@Component({
  selector: 'app-quality-page',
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
          <p class="eyebrow">{{ c().intro.eyebrow }}</p>
          <h2 style="margin-bottom:1.5rem">{{ c().intro.title }}</h2>
          @for (p of c().intro.paragraphs; track p; let first = $first) {
            <p [style.margin-top]="first ? null : '1rem'">{{ p }}</p>
          }
        </div>
        <div class="split__media">
          <picture>
            <source
              type="image/avif"
              srcset="assets/images/octg-threads-480.avif 480w, assets/images/octg-threads.avif 900w"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <img
              [src]="c().intro.imgSrc"
              srcset="assets/images/octg-threads-480.webp 480w, assets/images/octg-threads.webp 900w"
              sizes="(max-width: 1024px) 100vw, 45vw"
              [alt]="c().intro.imgAlt"
              width="900"
              height="602"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <div class="split__caption">
            <strong>{{ c().intro.captionTitle }}</strong>{{ c().intro.captionSub }}
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="container">
        <div class="section-head">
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
        <p class="regions-note">{{ c().standards.note }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">{{ c().credentials.eyebrow }}</p>
          <h2>{{ c().credentials.title }}</h2>
          <p class="lede">{{ c().credentials.lede }}</p>
        </div>
        <div class="creds" style="border-top-color:var(--line)">
          @for (cred of c().credentials.items; track cred.num) {
            <div class="cred" style="border-bottom-color:var(--line)">
              <span class="cred__num">{{ cred.num }}</span>
              <span class="cred__label" style="color:var(--muted)">{{ cred.label }}</span>
              <span class="cred__value" style="color:var(--ink)">
                {{ cred.prefix }}<strong>{{ cred.strong }}</strong>{{ cred.suffix ?? '' }}
              </span>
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
  `,
})
export class QualityPageComponent {
  private readonly langService = inject(LanguageService);
  private readonly seo = inject(SeoService);

  readonly lang = this.langService.lang;
  readonly c = computed(() => QUALITY_CONTENT[this.lang()]);

  constructor() {
    effect(() => {
      const currentLang = this.lang();
      const content = this.c();
      this.seo.update({
        title: content.seo.title,
        description: content.seo.description,
        path: `/${currentLang}/quality-standards/`,
        lang: currentLang,
      });
    });
  }
}

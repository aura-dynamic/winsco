import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../core/seo/seo.service';
import { LanguageService } from '../../../core/services/language.service';
import { SERVICES_CONTENT } from '../../../i18n/services.data';
import { CtaBandComponent } from '../../../shared/components/cta-band/cta-band.component';

@Component({
  selector: 'app-services-page',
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
      <div class="container">
        <p class="eyebrow">{{ c().eyebrow }}</p>
        <div style="border-top:1px solid var(--line)">
          @for (item of c().items; track item.id) {
            <article class="svc-detail" [id]="item.id">
              <span class="svc-detail__num">{{ item.num }}</span>
              <div>
                <h2>{{ item.title }}</h2>
                <p>{{ item.description }}</p>
                <div class="svc-tags">
                  @for (tag of item.tags; track tag) {
                    <span class="svc-tag">{{ tag }}</span>
                  }
                </div>
              </div>
              <a class="btn btn--ghost-dark svc-detail__link" [routerLink]="['/', lang(), 'contact']">
                {{ c().enquireLabel }}
              </a>
            </article>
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
export class ServicesPageComponent {
  private readonly langService = inject(LanguageService);
  private readonly seo = inject(SeoService);

  readonly lang = this.langService.lang;
  readonly c = computed(() => SERVICES_CONTENT[this.lang()]);

  constructor() {
    effect(() => {
      const currentLang = this.lang();
      const content = this.c();
      this.seo.update({
        title: content.seo.title,
        description: content.seo.description,
        path: `/${currentLang}/services/`,
        lang: currentLang,
        includeServicesSchema: true,
      });
    });
  }
}

import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-cta-band',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="cta-band">
      <div class="container cta-band__inner">
        <div>
          <h2>{{ title() }}</h2>
          <p>{{ subtitle() }}</p>
        </div>
        <a class="btn btn--accent" [routerLink]="['/', langService.lang(), 'contact']">
          {{ buttonLabel() }}
        </a>
      </div>
    </section>
  `,
})
export class CtaBandComponent {
  readonly langService = inject(LanguageService);
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly buttonLabel = input.required<string>();
}

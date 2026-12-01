import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="lang-switch" role="group" aria-label="Language">
      @if (langService.lang() === 'en') {
        <a [routerLink]="arUrl()">عربي</a>
      } @else {
        <a [routerLink]="enUrl()" class="active">EN</a>
      }
    </div>
  `,
})
export class LanguageSwitcherComponent {
  readonly langService = inject(LanguageService);
  readonly arUrl = computed(() => this.langService.alternateUrl('ar'));
  readonly enUrl = computed(() => this.langService.alternateUrl('en'));
}

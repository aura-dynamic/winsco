import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { LAYOUT_CONTENT } from '../../../i18n/layout.data';
import { ChannelIconComponent } from '../channel-icon/channel-icon.component';

@Component({
  selector: 'app-floating-whatsapp',
  standalone: true,
  imports: [ChannelIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="wa-fab"
      href="https://wa.me/218915006777"
      target="_blank"
      rel="noopener noreferrer"
      [attr.aria-label]="content().whatsappFabLabel"
      [attr.title]="content().whatsappFabTitle"
    >
      <app-channel-icon name="whatsapp" [size]="22" />
    </a>
  `,
})
export class FloatingWhatsAppComponent {
  private readonly langService = inject(LanguageService);
  readonly content = computed(() => LAYOUT_CONTENT[this.langService.lang()]);
}

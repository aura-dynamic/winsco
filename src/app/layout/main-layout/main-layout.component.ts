import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FloatingWhatsAppComponent } from '../../shared/components/floating-whatsapp/floating-whatsapp.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, FloatingWhatsAppComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header />
    <main>
      <router-outlet />
    </main>
    @defer (on immediate; hydrate on viewport) {
      <app-footer />
    }
    <app-floating-whatsapp />
  `,
})
export class MainLayoutComponent {}

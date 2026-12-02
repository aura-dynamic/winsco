import { DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LanguageService } from './core/services/language.service';
import { AboutPageComponent } from './features/about/pages/about-page.component';
import { HomePageComponent } from './features/home/pages/home-page.component';
import { QualityPageComponent } from './features/quality/pages/quality-page.component';
import { ServicesPageComponent } from './features/services/pages/services-page.component';
import { FloatingWhatsAppComponent } from './shared/components/floating-whatsapp/floating-whatsapp.component';
import { FooterComponent } from './shared/components/footer/footer.component';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      deferBlockBehavior: DeferBlockBehavior.Playthrough,
      imports: [
        App,
        FooterComponent,
        FloatingWhatsAppComponent,
        HomePageComponent,
        AboutPageComponent,
        ServicesPageComponent,
        QualityPageComponent,
      ],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render router-outlet', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });

  it('renders localized footer social links and safe external attributes', () => {
    const fixture = TestBed.createComponent(FooterComponent);
    const langService = TestBed.inject(LanguageService);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const tel = el.querySelector<HTMLAnchorElement>('a[href="tel:+218911111017"]');
    const wa = el.querySelector<HTMLAnchorElement>('a[href="https://wa.me/218915006777"]');
    const fb = el.querySelector<HTMLAnchorElement>(
      'a[href="https://www.facebook.com/winsco.inspection"]',
    );

    expect(tel).toBeTruthy();
    expect(wa?.textContent).toContain('WhatsApp');
    expect(wa?.textContent).toContain('+218 91 500 6777');
    expect(wa?.target).toBe('_blank');
    expect(wa?.rel).toBe('noopener noreferrer');
    expect(fb?.textContent?.trim()).toBe('Facebook');
    expect(fb?.target).toBe('_blank');
    expect(fb?.rel).toBe('noopener noreferrer');

    const credit = el.querySelector<HTMLElement>('.footer-credit');
    const creditLink = el.querySelector<HTMLAnchorElement>(
      'a.footer-credit__link[href="https://auradynamic.tn/"]',
    );
    expect(credit?.textContent?.replace(/\s+/g, ' ').trim()).toBe('Developed by Aura Dynamic');
    expect(creditLink?.textContent?.trim()).toBe('Aura Dynamic');
    expect(creditLink?.target).toBe('_blank');
    expect(creditLink?.rel).toBe('noopener noreferrer');
    expect(creditLink?.getAttribute('lang')).toBeNull();

    langService.lang.set('ar');
    fixture.detectChanges();
    expect(wa?.textContent).toContain('واتساب');
    expect(fb?.textContent?.trim()).toBe('فيسبوك');
    expect(credit?.textContent?.replace(/\s+/g, ' ').trim()).toBe('تطوير Aura Dynamic');
    expect(creditLink?.getAttribute('lang')).toBe('en');
    expect(creditLink?.getAttribute('dir')).toBe('ltr');
  });

  it('renders floating WhatsApp button with localized accessible label and title', () => {
    const fixture = TestBed.createComponent(FloatingWhatsAppComponent);
    const langService = TestBed.inject(LanguageService);
    fixture.detectChanges();

    const link = (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>('a.wa-fab');
    expect(link?.getAttribute('href')).toBe('https://wa.me/218915006777');
    expect(link?.target).toBe('_blank');
    expect(link?.rel).toBe('noopener noreferrer');
    expect(link?.getAttribute('aria-label')).toBe('Chat with WINSCO on WhatsApp');
    expect(link?.title).toContain('+218 91 500 6777');

    langService.lang.set('ar');
    fixture.detectChanges();
    expect(link?.getAttribute('aria-label')).toBe('تواصل مع وينسكو عبر واتساب');
    expect(link?.title).toContain('+218 91 500 6777');
  });

  it('presents concise homepage overviews while keeping full catalogues on Services and Quality & Standards', async () => {
    const langService = TestBed.inject(LanguageService);
    langService.lang.set('en');

    const homeFixture = TestBed.createComponent(HomePageComponent);
    homeFixture.detectChanges();
    await homeFixture.whenStable();
    homeFixture.detectChanges();
    const homeEl = homeFixture.nativeElement as HTMLElement;
    const capCards = Array.from(homeEl.querySelectorAll<HTMLElement>('.cap-card'));
    expect(capCards.length).toBe(4);
    for (const card of capCards) {
      expect(Array.from(card.children).map((el) => el.tagName.toLowerCase())).toEqual([
        'span',
        'h3',
        'p',
      ]);
    }
    expect(homeEl.querySelectorAll('.svc-row').length).toBe(0);
    expect(homeEl.querySelectorAll('.section--divided').length).toBe(0);
    const trustSection = homeEl.querySelector('.creds')?.closest('section');
    expect(trustSection?.classList.contains('section--tint')).toBe(true);
    expect(trustSection?.classList.contains('section--dark')).toBe(false);
    expect(homeEl.querySelectorAll('.cred').length).toBe(3);
    expect(homeEl.querySelectorAll('.std-pill').length).toBe(7);
    expect(homeEl.querySelectorAll('.std-row').length).toBe(0);
    expect(homeEl.querySelectorAll('.region').length).toBe(4);
    expect(homeEl.querySelector('.regions-note')?.textContent).toContain('not WINSCO branch offices');
    expect(
      homeEl.querySelectorAll('.section-cta-row a.btn--ghost-dark[href="/en/quality-standards"]')
        .length,
    ).toBe(2);
    expect(homeEl.querySelector('a[href="/en/services"]')).toBeTruthy();
    const enCategoryLinks = Array.from(homeEl.querySelectorAll<HTMLAnchorElement>('.cats > a, .cat-stack > a'));
    expect(enCategoryLinks.length).toBe(3);
    expect(enCategoryLinks.map((a) => a.getAttribute('href'))).toEqual([
      '/en/services',
      '/en/services',
      '/en/services',
    ]);

    langService.lang.set('ar');
    homeFixture.detectChanges();
    expect(homeEl.querySelector('a[href="/ar/quality-standards"]')).toBeTruthy();
    expect(homeEl.querySelector('.regions-note')?.textContent).toContain('وليست فروعًا');
    const arCategoryLinks = Array.from(homeEl.querySelectorAll<HTMLAnchorElement>('.cats > a, .cat-stack > a'));
    expect(arCategoryLinks.map((a) => a.getAttribute('href'))).toEqual([
      '/ar/services',
      '/ar/services',
      '/ar/services',
    ]);

    langService.lang.set('en');
    const aboutFixture = TestBed.createComponent(AboutPageComponent);
    aboutFixture.detectChanges();
    const aboutEl = aboutFixture.nativeElement as HTMLElement;
    expect(aboutEl.textContent).toContain('Total Independence');
    expect(aboutEl.textContent).toContain('Our mission');
    expect(aboutEl.querySelectorAll('.cred').length).toBe(0);
    expect(aboutEl.querySelector('.qual-callout a[href="/en/quality-standards"]')).toBeTruthy();
    expect(aboutEl.querySelectorAll('.region').length).toBe(4);

    const servicesFixture = TestBed.createComponent(ServicesPageComponent);
    servicesFixture.detectChanges();
    expect((servicesFixture.nativeElement as HTMLElement).querySelectorAll('.svc-detail').length).toBe(
      10,
    );

    const qualityFixture = TestBed.createComponent(QualityPageComponent);
    qualityFixture.detectChanges();
    const qualityEl = qualityFixture.nativeElement as HTMLElement;
    expect(qualityEl.querySelectorAll('.std-row').length).toBe(9);
    expect(qualityEl.querySelectorAll('.cred').length).toBe(6);
  });
});

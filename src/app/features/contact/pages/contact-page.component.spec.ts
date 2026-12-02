import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { WEB3FORMS_CONFIG } from '../../../core/config/web3forms.config';
import { LanguageService } from '../../../core/services/language.service';
import { ContactPageComponent } from './contact-page.component';
import { EnquiryService } from '../services/enquiry.service';

describe('ContactPageComponent', () => {
  function setup(accessKey = 'test-web3forms-key') {
    TestBed.configureTestingModule({
      imports: [ContactPageComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        EnquiryService,
        {
          provide: WEB3FORMS_CONFIG,
          useValue: {
            endpoint: 'https://api.web3forms.com/submit',
            accessKey,
          },
        },
      ],
    });

    const fixture = TestBed.createComponent(ContactPageComponent);
    const component = fixture.componentInstance;
    const httpMock = TestBed.inject(HttpTestingController);
    const langService = TestBed.inject(LanguageService);
    fixture.detectChanges();
    return { fixture, component, httpMock, langService };
  }

  function fillValidForm(component: ContactPageComponent) {
    component.form.setValue({
      name: 'Ahmed Mansour',
      company: 'Libya Oilfield Ops',
      email: 'ahmed@example.com',
      phone: '+218 91 000 0000',
      service: 'ndt',
      message: 'Requesting NDT inspection quotation for rig components.',
      botcheck: '',
    });
  }

  it('validates required fields and blocks invalid submission', () => {
    const { fixture, component, httpMock } = setup();
    component.onSubmit();
    fixture.detectChanges();

    expect(component.form.invalid).toBe(true);
    expect(component.formState()).toBe('idle');
    expect(component.hasError('name')).toBe(true);
    expect(component.hasError('company')).toBe(true);
    expect(component.hasError('email')).toBe(true);
    expect(component.hasError('service')).toBe(true);
    expect(component.hasError('message')).toBe(true);

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.field.has-error').length).toBe(5);
    httpMock.expectNone('https://api.web3forms.com/submit');
  });

  it('validates email format', () => {
    const { fixture, component, httpMock } = setup();
    fillValidForm(component);
    component.form.controls.email.setValue('not-an-email');
    component.onSubmit();
    fixture.detectChanges();

    expect(component.form.controls.email.hasError('email')).toBe(true);
    expect(component.hasError('email')).toBe(true);
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Please enter a valid email address.');
    httpMock.expectNone('https://api.web3forms.com/submit');
  });

  it('does not pretend submission succeeds when Web3Forms accessKey is unconfigured', () => {
    const { fixture, component, httpMock } = setup('');
    fillValidForm(component);
    component.onSubmit();
    fixture.detectChanges();

    expect(component.formState()).toBe('error');
    expect(component.errorKind()).toBe('not_configured');
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.form-status--error')?.textContent).toContain(
      'requires a Web3Forms access key',
    );
    expect(el.querySelector('.form-status--success')).toBeNull();
    httpMock.expectNone('https://api.web3forms.com/submit');
  });

  it('blocks automated spam submissions when honeypot field is filled', () => {
    const { component, httpMock } = setup();
    fillValidForm(component);
    component.form.controls.botcheck.setValue('spam-bot');
    component.onSubmit();

    expect(component.formState()).toBe('idle');
    httpMock.expectNone('https://api.web3forms.com/submit');
  });

  it('handles loading state, prevents duplicate submissions, and displays success on Web3Forms confirmation', () => {
    const { fixture, component, httpMock } = setup('live-key-placeholder');
    fillValidForm(component);

    // First submit enters loading state
    component.onSubmit();
    fixture.detectChanges();
    expect(component.formState()).toBe('submitting');
    const btn = fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
    expect(btn.textContent?.trim()).toBe('Sending…');

    // Duplicate submit while loading must be ignored
    component.onSubmit();

    const req = httpMock.expectOne('https://api.web3forms.com/submit');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.access_key).toBe('live-key-placeholder');
    expect(req.request.body.from_name).toBe('WINSCO Corporate Website');
    expect(req.request.body.replyto).toBe('ahmed@example.com');
    expect(req.request.body.email).toBe('ahmed@example.com');
    expect(req.request.body.service).toBe('Non-Destructive Testing (NDT)');
    expect(req.request.body.language).toBe('English (EN)');
    expect(req.request.body.subject).toBe('New Website Enquiry: Non-Destructive Testing (NDT)');
    expect(req.request.body.botcheck).toBe(false);
    req.flush({ success: true, message: 'Email sent' });
    fixture.detectChanges();

    expect(component.formState()).toBe('success');
    expect(component.form.controls.name.value).toBe('');
    const status = fixture.nativeElement.querySelector('.form-status--success') as HTMLElement;
    expect(status?.textContent).toContain('Your enquiry has been sent.');
    httpMock.verify();
  });

  it('handles Web3Forms HTTP failure and API error response without resetting form', () => {
    const { fixture, component, httpMock } = setup('live-key-placeholder');
    fillValidForm(component);

    component.onSubmit();
    const req = httpMock.expectOne('https://api.web3forms.com/submit');
    req.flush({ success: false, message: 'Invalid key' }, { status: 400, statusText: 'Bad Request' });
    fixture.detectChanges();

    expect(component.formState()).toBe('error');
    expect(component.errorKind()).toBe('api_error');
    expect(component.form.controls.name.value).toBe('Ahmed Mansour');
    const status = fixture.nativeElement.querySelector('.form-status--error') as HTMLElement;
    expect(status?.textContent).toContain('Unable to send your enquiry right now.');
    httpMock.verify();
  });

  it('renders Arabic labels and RTL feedback when language is ar', () => {
    const { fixture, component, langService, httpMock } = setup('');
    langService.lang.set('ar');
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('اتصل بنا');
    expect(document.documentElement.dir).toBe('rtl');

    fillValidForm(component);
    component.onSubmit();
    fixture.detectChanges();

    expect(el.querySelector('.form-status--error')?.textContent).toContain('مفتاح Web3Forms');
    httpMock.expectNone('https://api.web3forms.com/submit');
  });

  it('sets validated replyto, preserves multiline messages, and prevents header CRLF injection on Arabic submission', () => {
    const { component, langService, httpMock } = setup('live-key-placeholder');
    langService.lang.set('ar');
    component.form.setValue({
      name: "Tariq\r\nBcc: evil@example.com",
      company: 'Al-Brega Services & Co.',
      email: 'tariq@client.ly',
      phone: '',
      service: 'octg',
      message: 'السطر الأول: طلب فحص أنابيب OCTG\r\nالسطر الثاني: <script>alert(1)</script> & details',
      botcheck: '',
    });

    component.onSubmit();

    const req = httpMock.expectOne('https://api.web3forms.com/submit');
    expect(req.request.body.name).toBe('Tariq Bcc: evil@example.com');
    expect(req.request.body.replyto).toBe('tariq@client.ly');
    expect(req.request.body.phone).toBe('Not provided');
    expect(req.request.body.service).toBe('Tubing & Casing Inspection (OCTG)');
    expect(req.request.body.language).toBe('Arabic (AR)');
    expect(req.request.body.message).toBe(
      'السطر الأول: طلب فحص أنابيب OCTG\nالسطر الثاني: <script>alert(1)</script> & details',
    );
    req.flush({ success: true });
    httpMock.verify();
  });

  it('displays WhatsApp as a separate localized channel while preserving telephone and email', () => {
    const { fixture, langService } = setup();
    const el = fixture.nativeElement as HTMLElement;

    const tel = el.querySelector<HTMLAnchorElement>('a[href="tel:+218911111017"]');
    const email = el.querySelector<HTMLAnchorElement>('a[href="mailto:winsco.infos@winsco.ly"]');
    const wa = el.querySelector<HTMLAnchorElement>('a[href="https://wa.me/218915006777"]');

    expect(tel?.textContent?.trim()).toBe('+218 91 111 10 17');
    expect(email?.textContent?.trim()).toBe('winsco.infos@winsco.ly');
    expect(wa?.textContent?.trim()).toBe('+218 91 500 6777');
    expect(wa?.target).toBe('_blank');
    expect(wa?.rel).toContain('noopener');
    expect(wa?.rel).toContain('noreferrer');
    expect(wa?.closest('li')?.querySelector('strong')?.textContent?.trim()).toBe('WhatsApp');
    expect(el.textContent).not.toContain('available on request');

    langService.lang.set('ar');
    fixture.detectChanges();
    expect(wa?.closest('li')?.querySelector('strong')?.textContent?.trim()).toBe('واتساب');
  });
});

import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../../core/seo/seo.service';
import { LanguageService } from '../../../core/services/language.service';
import { CONTACT_CONTENT } from '../../../i18n/contact.data';
import { ChannelIconComponent } from '../../../shared/components/channel-icon/channel-icon.component';
import { EnquiryService } from '../services/enquiry.service';

export type FormState = 'idle' | 'submitting' | 'success' | 'error';
export type ErrorKind = 'none' | 'not_configured' | 'api_error';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, ChannelIconComponent],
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
      <div class="container contact-grid">
        <aside class="contact-card">
          <h2>{{ c().info.heading }}</h2>
          <ul>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
              </svg>
              <div>
                <strong>{{ c().info.telLabel }}</strong>
                <a href="tel:+218911111017" dir="ltr">+218 91 111 10 17</a>
              </div>
            </li>
            <li>
              <app-channel-icon name="whatsapp" />
              <div>
                <strong>{{ c().info.whatsappLabel }}</strong>
                <a
                  href="https://wa.me/218915006777"
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  [attr.aria-label]="c().info.whatsappAria"
                >
                  +218 91 500 6777
                </a>
              </div>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 7 10 6 10-6" />
              </svg>
              <div>
                <strong>{{ c().info.emailLabel }}</strong>
                <a href="mailto:winsco.infos@winsco.ly">winsco.infos@winsco.ly</a>
              </div>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <strong>{{ c().info.addressLabel }}</strong>
                <span>{{ c().info.addressValue }}</span>
              </div>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="4" y="2" width="16" height="20" rx="1" />
                <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" />
              </svg>
              <div>
                <strong>{{ c().info.companyLabel }}</strong>
                <span>{{ c().info.companyValue }}</span>
              </div>
            </li>
          </ul>
        </aside>

        <div>
          <p class="eyebrow">{{ c().form.eyebrow }}</p>
          <h2 style="margin-bottom:1.5rem">{{ c().form.heading }}</h2>
          <form class="form" [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
            <!-- Honeypot field for spam protection -->
            <div class="hp-field" aria-hidden="true">
              <label for="botcheck">Leave blank</label>
              <input
                id="botcheck"
                type="text"
                formControlName="botcheck"
                tabindex="-1"
                autocomplete="off"
              />
            </div>

            <div class="field" [class.has-error]="hasError('name')">
              <label for="name">{{ c().form.nameLabel }}</label>
              <input
                id="name"
                type="text"
                formControlName="name"
                autocomplete="name"
                [attr.aria-invalid]="hasError('name')"
              />
              <span class="error-msg">{{ c().form.requiredMsg }}</span>
            </div>

            <div class="field" [class.has-error]="hasError('company')">
              <label for="company">{{ c().form.companyLabel }}</label>
              <input
                id="company"
                type="text"
                formControlName="company"
                autocomplete="organization"
                [attr.aria-invalid]="hasError('company')"
              />
              <span class="error-msg">{{ c().form.requiredMsg }}</span>
            </div>

            <div class="field" [class.has-error]="hasError('email')">
              <label for="email">{{ c().form.emailLabel }}</label>
              <input
                id="email"
                type="email"
                formControlName="email"
                autocomplete="email"
                [attr.aria-invalid]="hasError('email')"
              />
              <span class="error-msg">
                {{ form.controls.email.hasError('email') ? c().form.emailMsg : c().form.requiredMsg }}
              </span>
            </div>

            <div class="field">
              <label for="phone">
                {{ c().form.phoneLabel }} <span class="opt">{{ c().form.phoneOpt }}</span>
              </label>
              <input id="phone" type="tel" formControlName="phone" autocomplete="tel" dir="ltr" />
            </div>

            <div class="field field--full" [class.has-error]="hasError('service')">
              <label for="service">{{ c().form.serviceLabel }}</label>
              <select
                id="service"
                formControlName="service"
                [attr.aria-invalid]="hasError('service')"
              >
                <option value="">{{ c().form.servicePlaceholder }}</option>
                @for (svc of c().form.services; track svc.value) {
                  <option [value]="svc.value">{{ svc.label }}</option>
                }
              </select>
              <span class="error-msg">{{ c().form.requiredMsg }}</span>
            </div>

            <div class="field field--full" [class.has-error]="hasError('message')">
              <label for="message">{{ c().form.messageLabel }}</label>
              <textarea
                id="message"
                formControlName="message"
                [attr.aria-invalid]="hasError('message')"
              ></textarea>
              <span class="error-msg">{{ c().form.requiredMsg }}</span>
            </div>

            @if (formState() === 'success') {
              <div class="form-status form-status--success is-visible" role="status" aria-live="polite">
                <strong>{{ c().form.successTitle }}</strong> {{ c().form.successMsg }}
              </div>
            } @else if (formState() === 'error') {
              <div class="form-status form-status--error is-visible" role="alert" aria-live="assertive">
                @if (errorKind() === 'not_configured') {
                  {{ c().form.notConfiguredMsg }}
                } @else {
                  <strong>{{ c().form.errorTitle }}</strong> {{ c().form.errorMsg }}
                }
              </div>
            }

            <div class="form__foot">
              <button
                class="btn btn--accent"
                type="submit"
                [disabled]="formState() === 'submitting'"
                [attr.aria-busy]="formState() === 'submitting'"
              >
                {{ formState() === 'submitting' ? c().form.submittingLabel : c().form.submitLabel }}
              </button>
              <span class="form__note">{{ c().form.privacyNote }}</span>
            </div>
          </form>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="container location-panel">
        <div>
          <p class="eyebrow">{{ c().visit.eyebrow }}</p>
          <h3>{{ c().visit.heading }}</h3>
          <p>{{ c().visit.text }}</p>
        </div>
        <div>
          <p class="eyebrow">{{ c().visit.addressEyebrow }}</p>
          <h3>{{ c().visit.companyName }}</h3>
          <p>
            {{ c().visit.addressLine }}<br />
            <a href="tel:+218911111017" dir="ltr">+218 91 111 10 17</a> ·
            <a href="mailto:winsco.infos@winsco.ly">winsco.infos@winsco.ly</a>
          </p>
        </div>
      </div>
    </section>
  `,
})
export class ContactPageComponent {
  private readonly langService = inject(LanguageService);
  private readonly seo = inject(SeoService);
  private readonly fb = inject(FormBuilder);
  private readonly enquiryService = inject(EnquiryService);

  readonly lang = this.langService.lang;
  readonly c = computed(() => CONTACT_CONTENT[this.lang()]);
  readonly formState = signal<FormState>('idle');
  readonly errorKind = signal<ErrorKind>('none');
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    company: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    service: ['', Validators.required],
    message: ['', Validators.required],
    botcheck: [''],
  });

  constructor() {
    effect(() => {
      const currentLang = this.lang();
      const content = this.c();
      this.seo.update({
        title: content.seo.title,
        description: content.seo.description,
        path: `/${currentLang}/contact/`,
        lang: currentLang,
      });
    });
  }

  hasError(controlName: keyof typeof this.form.controls): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.touched || this.submitted());
  }

  onSubmit(): void {
    if (this.formState() === 'submitting') {
      return;
    }

    this.submitted.set(true);
    this.errorKind.set('none');

    if (this.form.invalid) {
      this.formState.set('idle');
      return;
    }

    // Honeypot check: silently ignore automated bot submissions
    if (this.form.controls.botcheck.value.trim().length > 0) {
      return;
    }

    if (!this.enquiryService.isConfigured()) {
      this.formState.set('error');
      this.errorKind.set('not_configured');
      return;
    }

    const val = this.form.getRawValue();
    const serviceLabel =
      CONTACT_CONTENT.en.form.services.find((s) => s.value === val.service)?.label ?? val.service;
    this.formState.set('submitting');

    this.enquiryService
      .submit({
        name: val.name.trim(),
        company: val.company.trim(),
        email: val.email.trim(),
        phone: val.phone.trim(),
        service: serviceLabel,
        message: val.message.trim(),
        language: this.lang(),
      })
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.formState.set('success');
            this.form.reset();
            this.submitted.set(false);
          } else {
            this.formState.set('error');
            this.errorKind.set('api_error');
          }
        },
        error: () => {
          this.formState.set('error');
          this.errorKind.set('api_error');
        },
      });
  }
}

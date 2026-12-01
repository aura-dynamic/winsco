import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { WEB3FORMS_CONFIG } from '../../../core/config/web3forms.config';

export interface EnquiryPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  language?: 'en' | 'ar';
}

export interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

const SINGLE_LINE_CONTROL_CHARS = /[\r\n\u0000-\u001F\u007F]+/g;
const MULTILINE_CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g;

export function sanitizeSingleLine(value: string): string {
  return value.replace(SINGLE_LINE_CONTROL_CHARS, ' ').trim();
}

export function sanitizeMultiline(value: string): string {
  return value.replace(/\r\n?/g, '\n').replace(MULTILINE_CONTROL_CHARS, '').trim();
}

@Injectable()
export class EnquiryService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(WEB3FORMS_CONFIG);

  isConfigured(): boolean {
    return this.config.accessKey.trim().length > 0;
  }

  submit(payload: EnquiryPayload): Observable<Web3FormsResponse> {
    const name = sanitizeSingleLine(payload.name);
    const company = sanitizeSingleLine(payload.company);
    const email = sanitizeSingleLine(payload.email);
    const phone = sanitizeSingleLine(payload.phone) || 'Not provided';
    const service = sanitizeSingleLine(payload.service);
    const language = payload.language === 'ar' ? 'Arabic (AR)' : 'English (EN)';
    const message = sanitizeMultiline(payload.message);

    return this.http
      .post<Web3FormsResponse>(
        this.config.endpoint,
        {
          access_key: this.config.accessKey.trim(),
          subject: `New Website Enquiry: ${service}`,
          from_name: 'WINSCO Corporate Website',
          replyto: email,
          name,
          company,
          email,
          phone,
          service,
          language,
          message,
          botcheck: false,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        },
      )
      .pipe(
        map((res) => ({
          success: res?.success === true,
          message: res?.message,
        })),
      );
  }
}

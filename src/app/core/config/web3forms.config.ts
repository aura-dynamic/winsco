import { InjectionToken } from '@angular/core';

export interface Web3FormsConfig {
  endpoint: string;
  /**
   * Public Web3Forms access key.
   * Leave empty until the official WINSCO Web3Forms key is provisioned.
   */
  accessKey: string;
}

export const DEFAULT_WEB3FORMS_CONFIG: Web3FormsConfig = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '6055886e-527f-4462-8b3c-a9694e0f21aa',
};

export const WEB3FORMS_CONFIG = new InjectionToken<Web3FormsConfig>('WEB3FORMS_CONFIG', {
  providedIn: 'root',
  factory: () => DEFAULT_WEB3FORMS_CONFIG,
});

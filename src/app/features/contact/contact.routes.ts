import { provideHttpClient, withFetch } from '@angular/common/http';
import { Routes } from '@angular/router';
import { ContactPageComponent } from './pages/contact-page.component';
import { EnquiryService } from './services/enquiry.service';

export const CONTACT_ROUTES: Routes = [
  {
    path: '',
    providers: [provideHttpClient(withFetch()), EnquiryService],
    component: ContactPageComponent,
  },
];

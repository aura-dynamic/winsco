# WINSCO Branded Email Notification Setup (Web3Forms)

This document details how Web3Forms handles enquiry notifications submitted from `https://www.winsco.ly/en/contact/` and `https://www.winsco.ly/ar/contact/`, what is already implemented in the Angular frontend, and what requires Web3Forms dashboard configuration and live testing.

---

## 1. Web3Forms Capability Audit (Verified Against Web3Forms Documentation)

| Capability | Free Tier | Pro Tier (`~$12–$15/mo` or `~$149/yr`) | Implementation Status |
|---|---|---|---|
| **Sender Address (`From`)** | Controlled by Web3Forms (SPF/DKIM aligned; never spoofs visitor email) | Controlled by Web3Forms | Configured cleanly; `from_name` is set to `'WINSCO Corporate Website'` in [EnquiryService](file:///c:/Users/LEGION%205/OneDrive/Documents/GitHub/winsco/src/app/features/contact/services/enquiry.service.ts) |
| **`Reply-To` Header** | Supported automatically from `email` field and explicit `replyto` field | Supported | Frontend sets both `email` and `replyto` strictly from Angular's validated `form.controls.email` (stripped of CR/LF characters) |
| **Custom Email Subject (`subject`)** | Uses Web3Forms default system subject | Custom `subject` field supported | Frontend already submits `subject: "New Website Enquiry: <Service Name>"` |
| **Custom HTML Notification Template** | Limited to built-in default layouts (`3` presets); raw client HTML is not accepted | Full Custom HTML Email Templates via Web3Forms Dashboard (`{{variable}}` smart placeholders) | Branded HTML template prepared at [winsco-enquiry-notification.html](file:///c:/Users/LEGION%205/OneDrive/Documents/GitHub/winsco/docs/email/winsco-enquiry-notification.html) ready to paste in Web3Forms Pro Dashboard |

**Why raw HTML templates cannot live purely in frontend requests**: Web3Forms disables client-supplied raw email HTML in `POST https://api.web3forms.com/submit` because access keys are public client values; otherwise any third party could inject phishing HTML using a public access key. Server-side rendering inside the Web3Forms Pro Dashboard solves this without adding a backend server.

---

## 2. Frontend Implementation Details

1. **`EnquiryService` ([enquiry.service.ts](file:///c:/Users/LEGION%205/OneDrive/Documents/GitHub/winsco/src/app/features/contact/services/enquiry.service.ts))**:
   - Strips `\r`, `\n`, and ASCII control characters from single-line header/metadata fields (`name`, `company`, `email`, `replyto`, `phone`, `service`, `subject`) to block header-injection payloads.
   - Normalizes `\r\n` → `\n` and removes binary control characters from `message` while preserving line breaks (`\n`).
   - Sends validated visitor email as both `email` and `replyto`, ensuring email clients reply to the visitor while `From:` stays on Web3Forms' authenticated sending domain.
   - Defaults empty optional phone numbers to `'Not provided'` and tags visitor locale (`'English (EN)'` or `'Arabic (AR)'`).
2. **`ContactPageComponent` ([contact-page.component.ts](file:///c:/Users/LEGION%205/OneDrive/Documents/GitHub/winsco/src/app/features/contact/pages/contact-page.component.ts))**:
   - Resolves service codes (`ndt`, `octg`, etc.) to full service names (`Non-Destructive Testing (NDT)`, `Tubing & Casing Inspection (OCTG)`, etc.) so notifications are immediately readable regardless of EN/AR form language.

---

## 3. Web3Forms Dashboard Configuration Steps

1. **Create / Sign in to Web3Forms**: Obtain the public `access_key` bound to `winsco.infos@winsco.ly` (or designated WINSCO mailbox) and verify the recipient email address via Web3Forms' confirmation link.
2. **Insert Key in Application**: Set `DEFAULT_WEB3FORMS_CONFIG.accessKey` in [web3forms.config.ts](file:///c:/Users/LEGION%205/OneDrive/Documents/GitHub/winsco/src/app/core/config/web3forms.config.ts), rebuild (`npm run build`), and deploy `dist/winsco/browser/`.
3. **Configure Custom HTML Template (Pro Plan)**:
   - Open Web3Forms Dashboard → **Email Templates** → **Custom HTML Template**.
   - Paste the contents of [winsco-enquiry-notification.html](file:///c:/Users/LEGION%205/OneDrive/Documents/GitHub/winsco/docs/email/winsco-enquiry-notification.html).
   - Confirm dashboard placeholders map cleanly to the posted fields:
     - `{{name}}`
     - `{{company}}`
     - `{{email}}`
     - `{{phone}}`
     - `{{service}}`
     - `{{language}}`
     - `{{message}}`
   - **Important XSS / Escaping Check**: Verify in a live test with `<script>alert(1)</script>` and `&` that Web3Forms' server-side template engine HTML-escapes `{{...}}` placeholders (do **not** switch `{{message}}` to triple-braces `{{{message}}}`).
4. **If Remaining on the Web3Forms Free Tier**:
   - Custom HTML branding and custom `subject` lines are disabled by Web3Forms on Free tier, **however**:
     - Select Web3Forms' cleanest built-in card layout in the dashboard.
     - `replyto` / `email` Reply-To functionality and all sanitized enquiry fields (`name`, `company`, `email`, `phone`, `service`, `language`, `message`) still work automatically without any backend.
   - Alternative if full branded HTML emails are mandatory without Web3Forms Pro: replace only the `WEB3FORMS_CONFIG.endpoint` target with a lightweight serverless endpoint (e.g., Cloudflare Worker or OVH mail relay calling Postmark/Resend/SMTP) while keeping the same Angular form and HTML template.

---

## 4. Live Verification Checklist (Required Before Marking Live Ready)

Email delivery and client Reply-To behavior **are not yet live-verified** because `DEFAULT_WEB3FORMS_CONFIG.accessKey` is empty (`''`). After provisioning a live key:

- [ ] Submit a live English enquiry on `/en/contact/`.
- [ ] Submit a live Arabic enquiry on `/ar/contact/` with multiline paragraphs and special characters (`&`, `<`, `>`, quotes).
- [ ] Inspect the raw email headers in Gmail and Outlook:
  - Confirm `From` is Web3Forms (not visitor address).
  - Confirm `Reply-To` equals the submitted visitor email.
  - Click **Reply** and confirm the composer addresses the visitor cleanly.
- [ ] Verify line breaks preserve cleanly, raw `<script>` strings render inert as literal text (no unescaped HTML execution), and mobile (`390px`) email layout stacks cleanly without horizontal scroll.

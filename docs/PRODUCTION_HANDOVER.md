# WINSCO Production Configuration Inventory & Handover

**Project**: WINSCO — Worthy Inspection Company (`https://www.winsco.ly`)  
**Stack**: Angular 22 standalone application with static prerendering (`outputMode: "static"`, `11` routes → `dist/winsco/browser/`)  
**Target Hosting**: OVH Shared Hosting (Apache static webspace)  
**Document Purpose**: Complete pre-launch inventory of credentials, unverified business facts, placeholder/watermarked assets, SEO settings, hosting requirements, and manual verification steps based directly on the current source code.

---

## 1. Executive Summary

The cleaned Angular 22 codebase builds cleanly (`npm run build` outputs prerendered EN/AR static routes to `dist/winsco/browser/`), passes all unit tests, and meets WCAG 2.2 AA and performance targets locally. However, **the site is not yet ready for public launch**. Four critical blockers currently remain in the repository and hosting setup:

1. **Unconfigured Contact Form**: `DEFAULT_WEB3FORMS_CONFIG.accessKey` in `src/app/core/config/web3forms.config.ts` is `''` (empty), so live online enquiries display the fallback phone/email notice instead of sending email.
2. **Watermarked Image (`gettyimages`)**: `public/assets/images/about-inspection.webp` and `about-inspection.avif` contain a visible Getty Images watermark (`Credit: Patamaporn Umnahanant`, ID `2244976312`) and must not be published.
3. **Placeholder Logo & Default Favicon**: `public/assets/img/logo.svg` contains a `PLACEHOLDER WORDMARK` SVG, and `public/favicon.ico` (`48x48`) is still the default Angular CLI icon.
4. **Unconfirmed Company & Service Details + Hosting Verification**: Hardcoded company phone, email, address, service claims, temporary industrial stock photos (including third-party `"AM"` coveralls in `rig-inspection.*`), and OVH live HTTPS/domain/`/.htaccess` rules require owner approval and live server verification.

---

## 2. Complete Configuration & External Services Inventory

Verified across `src/`, `public/`, `angular.json`, and `package.json`:

| Service | Configuration Location & Variable / Symbol | Current Value | Required Action | Where to Obtain It | Security Classification |
|---|---|---|---|---|---|
| **Web3Forms Access Key** | `src/app/core/config/web3forms.config.ts` → `DEFAULT_WEB3FORMS_CONFIG.accessKey` (token `WEB3FORMS_CONFIG`) | `''` (empty string) | Provision live key, insert into `DEFAULT_WEB3FORMS_CONFIG.accessKey` (or override `WEB3FORMS_CONFIG` in `src/app/app.config.ts`), rebuild, and test live submission | Web3Forms Dashboard (`https://web3forms.com` → Create Access Key) | **Public frontend value** (shipped in client bundle; locked server-side to recipient email) |
| **Web3Forms Recipient Mailbox** | Managed in Web3Forms Dashboard (`EnquiryService.submit()` in `src/app/features/contact/services/enquiry.service.ts` does not pass recipient email in payload) | Bound externally to Web3Forms key (**not configured yet**) | Bind key to `winsco.infos@winsco.ly` (or confirmed inbox), click Web3Forms verification email, verify delivery/spam filtering | Web3Forms confirmation email & Dashboard | **Private dashboard setting** (inbox address itself is public on site) |
| **Web3Forms Submit Endpoint** | `src/app/core/config/web3forms.config.ts` → `DEFAULT_WEB3FORMS_CONFIG.endpoint` | `'https://api.web3forms.com/submit'` (configured) | Keep as-is unless switching providers; allow in CSP `connect-src` if CSP headers are added later | Web3Forms Docs (`https://docs.web3forms.com`) | **Public frontend value** |
| **Form Spam Protection (Honeypot)** | `src/app/features/contact/pages/contact-page.component.ts` (`form.controls.botcheck`) & `EnquiryService.submit()` (`botcheck: false`) | Implemented (`honeypot`) | No action needed at launch; if spam occurs later, enable Turnstile/hCaptcha in Web3Forms + frontend widget | N/A (Turnstile/hCaptcha dashboards if added later) | Client honeypot = **None**; CAPTCHA secret key (if added) = **Private secret** (stays in Web3Forms) |
| **Google Search Console Verification** | **Missing** (no meta tag in `src/index.html` or verification file in `public/`) | Missing | Verify `winsco.ly` property via OVH DNS `TXT` record (recommended, zero code change) or HTML file in `public/`, then submit `https://www.winsco.ly/sitemap.xml` | Google Search Console (`https://search.google.com/search-console`) | HTML token = **Public frontend value** / DNS `TXT` = **DNS record** |
| **Bing Webmaster Tools Verification** | **Missing** | Missing | Optional post-launch verification (direct DNS/HTML or import from Google Search Console) + sitemap submission | Bing Webmaster Tools (`https://www.bing.com/webmasters`) | **Public frontend value** / **DNS record** |
| **Web Analytics (GA4 / GTM / Matomo / Plausible)** | **None present** (verified 0 tracking scripts or IDs in repo) | Intentionally absent | **Optional**: decide if analytics is wanted post-launch; ensure async loading preserves TBT/LCP budgets | Chosen analytics provider dashboard | Measurement/Site ID = **Public frontend value**; API secrets = **Private secret** |
| **Social / Messaging Links (WhatsApp, LinkedIn, etc.)** | Text note only in `src/app/i18n/contact.data.ts` (`info.whatsappNote`: L74, L141); no `wa.me` or social links in footer or `SeoService` (`sameAs` omitted) | Text note only | Confirm WhatsApp availability on `+218 91 111 10 17`; add official social links / `sameAs` only if approved by WINSCO | Official WINSCO accounts | **Public business information** |

---

## 3. Company Information Requiring Confirmation

Every hardcoded corporate fact below exists verbatim in the codebase and **must be confirmed by WINSCO** before public launch. **Phone, email, and address are duplicated across multiple files** — any change must update every listed file.

### 3.1 Core Contact & Identity (Multiple Locations)

| Data Field | Current Codebase Value | Exact Files & Symbols / Lines | Action Needed |
|---|---|---|---|
| **Company Name (EN)** | `WINSCO — Worthy Inspection Company` / `WINSCO (Worthy Inspection Company)` | `src/index.html` (L5), `src/app/core/seo/seo.service.ts` (L43, L110), `src/app/i18n/layout.data.ts` (L32, L44), `src/app/i18n/home.data.ts` (L70, L91, L95), `src/app/i18n/about.data.ts` (L45, L59, L63, L77), `src/app/i18n/contact.data.ts` (L73, L118, L140, L185) | Confirm exact registered English trade name |
| **Company Name (AR)** | `وينسكو (Worthy Inspection Company)` / copyright `وينسكو — شركة التفتيش الجديرة. جميع الحقوق محفوظة.` | `src/app/i18n/layout.data.ts` (L56, L68), `src/app/i18n/home.data.ts` (L197, L218), `src/app/i18n/about.data.ts` (L103) | Confirm approved Arabic legal name & copyright wording (`شركة التفتيش الجديرة`) |
| **Copyright Year & Line** | Dynamic year via `new Date().getFullYear()` + `LAYOUT_CONTENT[lang].copyright` | `src/app/shared/components/footer/footer.component.ts` (L71, L82), `src/app/i18n/layout.data.ts` (L44, L68) | Confirm wording; dynamic year auto-updates at build/runtime |
| **Telephone** | `+218 91 111 10 17` (`tel:+218911111017`) | **6 places**: `footer.component.ts` (L51), `contact-page.component.ts` (L40, L205), `seo.service.ts` (L113), `contact.data.ts` (L110, L177) | Confirm phone number is active and answered; confirm WhatsApp availability claim (`contact.data.ts` L74, L141) |
| **Email Address** | `winsco.infos@winsco.ly` | **6 places**: `footer.component.ts` (L58), `contact-page.component.ts` (L50, L206), `seo.service.ts` (L114), `contact.data.ts` (L110, L177) | Confirm mailbox exists, is actively monitored, and receives mail cleanly |
| **Physical Address** | EN: `Gargaresh Road, km 7, Tripoli, Libya` / JSON-LD: `streetAddress: 'Gargaresh Road, km 7'`, `addressLocality: 'Tripoli'`, `addressCountry: 'LY'` / AR: `طريق قرقارش، الكيلومتر 7، طرابلس، ليبيا` | `seo.service.ts` (L115–120), `layout.data.ts` (L43, L67), `contact.data.ts` (L71, L116, L119, L138, L183, L186) | Confirm exact office location and whether visitors must schedule ahead (`contact.data.ts` L116, L183) |
| **Opening / Operating Hours** | No dedicated opening-hours table or schema (`openingHoursSpecification` omitted); operational claim states `"24 hours of every day"` / `"على مدار 24 ساعة"` | `src/app/i18n/home.data.ts` (L155, L282), `src/app/i18n/about.data.ts` (L60, L104) | Confirm whether 24/7 field service claim is accurate and whether office hours should be added on `/contact/` |
| **Social Media Links** | None present (`0` social URLs in footer or JSON-LD) | `footer.component.ts`, `seo.service.ts` | Confirm if WINSCO wants corporate LinkedIn or other profiles linked |

### 3.2 Corporate Claims, Mission, Services & Standards

| Content Area | Current Codebase Value | Exact Files | Action Needed |
|---|---|---|---|
| **Business Description & Positioning** | Independent inspection & testing services company; *"totally independent... without conflict of interest"*; staff experience *"between 15 and 25 years"*; *"qualified and certified by a third-party certifying company in all phases of inspection"* | `src/app/i18n/home.data.ts`, `src/app/i18n/about.data.ts`, `src/app/i18n/quality.data.ts` | Obtain legal/management sign-off on experience range, total independence claim, and third-party certification claim |
| **Mission Statement** | EN: `“Our mission is to provide better services in a shorter time.”` / AR: `«مهمتنا هي تقديم خدمات أفضل في وقت أقصر.»` | `src/app/i18n/about.data.ts` (L70–72, L114–116) | Confirm official wording |
| **International Experience List** | Regions listed as *professional experience, not branch locations*: Africa (`Tunisia, Algeria, Libya, Mauritania, Egypt`), Europe (`France, Italy, Germany, Belgium, United Kingdom`), Asia (`China`), Americas (`Mexico, Argentina`) | `src/app/i18n/home.data.ts` (`international` L158–169, L285–296); reused in `src/app/i18n/about.data.ts` | Confirm every listed country is accurate for WINSCO engineers |
| **Services Catalogue (`10` categories + `3` overview pillars)** | Overview: `Inspection`, `Staffing`, `Logistics`; Catalogue (`01`–`10`): `Non-Destructive Testing (NDT)`, `Reception & Construction Monitoring`, `Integrity & Inspection Engineering`, `Laboratory Testing`, `Third Party Mill Surveillance`, `Rig Component Inspection Services`, `Drilling & Completion Equipment Inspection`, `Tubing & Casing Inspection (OCTG)`, `Handling & Hoisting Equipment`, `Calibration & Verification of Measuring and Control Instruments` | `src/app/i18n/home.data.ts`, `src/app/i18n/services.data.ts`, `src/app/i18n/layout.data.ts` (`servicesLinks`), `src/app/i18n/contact.data.ts` (`form.services`) | Confirm all 10 capabilities (especially Lab Testing & Calibration) are active offerings; confirm whether keeping English technical service titles inside Arabic pages (`layout.data.ts` L59–65, `services.data.ts` L138–210, `home.data.ts` L259–270, `contact.data.ts` L155–164) is intended |
| **Referenced Technical Standards** | `ASNT-NDT L1 / L2 / L3`, `API Specifications`, `API RP 7G`, `API DS-1`, `API NS-2`, `API 5CT`, `API 8A / 8B / 8C / 7K / 7L`, `OEM` | `src/app/i18n/home.data.ts` (`standards.rows`), `src/app/i18n/quality.data.ts`, `src/app/i18n/services.data.ts` | Confirm WINSCO operates and holds current qualifications/procedures for each cited code; confirm English `name`/`ctx` values on Arabic standards table (`home.data.ts` L304–312) |

---

## 4. Domain, SEO & Search Engine Configuration

Every domain and SEO setting is anchored to `https://www.winsco.ly`. If the production domain changes (e.g., staging subdomain or non-`www` canonical host), update **all** locations below and re-run `npm run build`.

| SEO / Domain Item | Exact File(s) & Variable / Location | Current Configuration | Required Manual Verification / Change |
|---|---|---|---|
| **Canonical Base URL & Hreflang** | `src/app/core/seo/seo.service.ts` → `SITE_URL = 'https://www.winsco.ly'` (L14); `SeoService.update()` sets `canonical`, `hreflang="en"`, `hreflang="ar"`, `hreflang="x-default"` (`https://www.winsco.ly/`) | Configured for `https://www.winsco.ly` | Ensure OVH Multisite & HTTPS use `https://www.winsco.ly` consistently as primary host (redirect apex `winsco.ly` → `www.winsco.ly`) |
| **Static Sitemap (`10` routes)** | `public/sitemap.xml` (copied to `dist/winsco/browser/sitemap.xml`) | Contains all 10 EN/AR URLs with `en`, `ar`, `x-default` alternates | Update if domain changes or new pages are added; submit URL in Google Search Console |
| **Robots Crawl Directives** | `public/robots.txt` (L1–4) & `public/404.html` (L7) | `Allow: /` + `Sitemap: https://www.winsco.ly/sitemap.xml`; `404.html` sets `noindex` | No change needed unless staging site must remain unindexed (add `Disallow: /` only on staging!) |
| **Open Graph & Twitter/X Image** | `src/app/core/seo/seo.service.ts` → `DEFAULT_OG_IMAGE = '${SITE_URL}/assets/images/hero-platform.webp'` (L15) | Outputs `og:image` & `twitter:image` on all 10 routes (`og:type="website"`, `twitter:card="summary_large_image"`, `og:locale` `en_US`/`ar_LY`) | Replace/approve `hero-platform.webp` (keep `.webp`, `.jpeg`, or `.png` for social crawlers; avoid `.avif` as OG image) |
| **JSON-LD Structured Data** | `src/app/core/seo/seo.service.ts` → `setJsonLd()` (L96–140, `#winsco-jsonld`) | Emits `Organization` (`name`, `url`, `logo: https://www.winsco.ly/assets/img/logo.svg`, `telephone`, `email`, `address`), plus `Service` (`areaServed: 'Libya'`) when `ServicesPageComponent` passes `includeServicesSchema: true` | Confirm Organization telephone, email, street address, and `logo.svg` URL after replacing logo; validate on live URL using Schema/Rich Results validator |
| **Favicon & Document Icons** | `src/index.html` (L8: `assets/img/logo.svg`), `public/404.html` (L8: `/assets/img/logo.svg`), `public/favicon.ico` (`48x48`, `15,086 B`) | SVG icon points to placeholder `logo.svg`; `public/favicon.ico` is still the default Angular icon | Replace `public/favicon.ico` with a WINSCO `.ico` (`16x16`/`32x32`/`48x48`) and replace `public/assets/img/logo.svg` |
| **Search Console & Bing Verification** | Not yet in repo | Missing | Verify ownership via OVH DNS `TXT` record after launch; submit `https://www.winsco.ly/sitemap.xml` |

---

## 5. Assets, Images, Fonts & Branding Inventory

Verified directly on disk (`public/assets/` & `public/favicon.ico`):

### 5.1 Images & Branding Assets Requiring Replacement or Approval

| Asset Path(s) | Dimensions & Byte Size | Usage Location(s) | Status & Visual Check | Required Replacement Format & Size |
|---|---|---|---|---|
| `public/assets/images/about-inspection.webp`<br>`public/assets/images/about-inspection.avif` | `612x408` WebP (`44,116 B`)<br>AVIF (`22,985 B`) | About Page "Who We Are" (`about.data.ts` L64, L108; `about-page.component.ts` L40–48) | **CRITICAL BLOCKER — GETTY WATERMARKED** (visible `gettyimages`, `Credit: Patamaporn Umnahanant`, ID `2244976312`) | **Replace immediately** with clean WINSCO-owned or licensed photo (`3:2` landscape, e.g. `960x640` or `1200x800`) as `.avif` + `.webp`; update `width`/`height` in `about-page.component.ts` if aspect/dimensions change |
| `public/assets/img/logo.svg` | `viewBox="0 0 220 56"` (`874 B`) | Header (`header.component.ts` L17), Footer (`footer.component.ts` L17), Favicons (`src/index.html` L8, `public/404.html` L8), JSON-LD `Organization.logo` (`seo.service.ts` L112) | **CRITICAL BLOCKER — PLACEHOLDER WORDMARK** (`<!-- PLACEHOLDER WORDMARK — replace with the original WINSCO logo asset -->` on L2) | **Replace with official WINSCO SVG logo** (`220x56` or update `width`/`height` attrs). *Note CSS selector mismatch*: `_global.scss` L780 styles `.site-footer .brand img { filter: brightness(0) invert(1); }`, whereas `footer.component.ts` L17 places `.brand` directly on `<img class="brand">` — verify logo contrast/visibility on the dark `#171C22` footer |
| `public/favicon.ico` | `48x48` ICO (`15,086 B`) | Root `/favicon.ico` automatic browser/crawler fallback | **CRITICAL/HIGH — DEFAULT ANGULAR ICON** | Replace with branded WINSCO multi-size `.ico` (`16x16`, `32x32`, `48x48`) matching official logo |
| `public/assets/images/rig-inspection.webp` + `.avif`<br>`public/assets/images/rig-inspection-480.webp` + `.avif` | `800x600` WebP (`55,460 B`) / AVIF (`32,531 B`)<br>`480x360` WebP (`24,834 B`) / AVIF (`12,830 B`) | Home "About WINSCO" (`home.data.ts` L97, L224) & About "Total Independence" (`about.data.ts` L74, L118) | **Temporary stock photo — client approval/replacement needed** (no watermark, but shows a technician wearing coveralls with a visible third-party `"AM"` back patch) | Replace with WINSCO field crew/rig photo (`4:3`, `800x600` + `480x360` in `.avif` & `.webp`; keep `srcset` synchronized in `home-page.component.ts` & `about-page.component.ts`) |
| `public/assets/images/hero-platform.webp` + `.avif`<br>`-768.{webp,avif}` & `-480.{webp,avif}` | `1376x768` (`104,484 B` / `71,234 B`)<br>`768x429` (`41,162 B` / `17,667 B`)<br>`480x268` (`16,790 B` / `12,814 B`) | Home LCP Hero (`home.data.ts` L73, L200; `home-page.component.ts` L19–35; `seo.service.ts` L73 hero preload & L15 `DEFAULT_OG_IMAGE`) | **Temporary image — client approval needed** (clean/unwatermarked offshore platform; verify suitability for Tripoli/Libya field positioning) | If replacing, generate `1376w`, `768w`, `480w` in `.avif` + `.webp` (keep mobile `768.avif` compact ~`17 KB` for `<2.5s` LCP); **must stay synced** across `home.data.ts`, `home-page.component.ts`, and `seo.service.ts` (L15 + L73) |
| `public/assets/images/inspection-service.webp` + `.avif`<br>`public/assets/images/inspection-service-480.webp` + `.avif` | `960x640` (`23,494 B` / `15,850 B`)<br>`480x320` (`9,532 B` / `6,603 B`) | Home Services Overview (`home.data.ts` L107, L234; `home-page.component.ts` L128–137) | **Temporary image — client approval needed** (unwatermarked pipe paint-marker close-up) | If replacing, export `3:2` (`960x640` & `480x320`) in `.avif` + `.webp` |
| `public/assets/images/octg-threads.webp` + `.avif` | `900x602` WebP (`39,742 B`)<br>AVIF (`19,628 B`) | Quality & Standards (`quality.data.ts` L45, L75; `quality-page.component.ts` L36–44) | **Temporary image — client approval needed** (unwatermarked threaded tubulars) | If replacing, export `~3:2` (`900x602`) in `.avif` + `.webp` |

### 5.2 Self-Hosted Fonts (Verified Production-Ready)

Defined in `src/styles/themes/_fonts.scss` with `font-display: swap` and subsetted `unicode-range` (zero Google Fonts requests):

| Font File | Family & Weight | Byte Size | Notes |
|---|---|---|---|
| `public/assets/fonts/inter-latin.woff2` | `Inter` (`400..800` variable, Latin) | `29,296 B` | Serves English UI & Latin characters inside Arabic UI |
| `public/assets/fonts/ibm-plex-arabic-400.woff2` | `IBM Plex Sans Arabic` (`400`, Arabic) | `15,640 B` | Body copy on `/ar/*` |
| `public/assets/fonts/ibm-plex-arabic-600.woff2` | `IBM Plex Sans Arabic` (`600`, Arabic) | `16,060 B` | Subheadings/UI labels on `/ar/*` |
| `public/assets/fonts/ibm-plex-arabic-700.woff2` | `IBM Plex Sans Arabic` (`700`, Arabic) | `15,644 B` | Display headings on `/ar/*` |

*(Regenerate subsets only if future copy introduces glyphs outside the `unicode-range` blocks in `src/styles/themes/_fonts.scss`.)*

---

## 6. Application Configuration Analysis

Inspected across `angular.json`, `package.json`, `tsconfig*.json`, `src/app/`, `src/styles/`, and `src/server.ts`:

| Category | Findings & Exact Files |
|---|---|
| **Must Be Configured for Production** | `DEFAULT_WEB3FORMS_CONFIG.accessKey` in `src/app/core/config/web3forms.config.ts` (L14, currently `''`). Must be populated before production build. |
| **Must Keep Synced Across Files** | • `SITE_URL` (`seo.service.ts` L14) ↔ `public/robots.txt` L4 ↔ `public/sitemap.xml` (10 `<url>` blocks)<br>• Phone & Email (`footer.component.ts` L51, L58; `contact-page.component.ts` L40, L50, L205–206; `seo.service.ts` L113–114; `contact.data.ts` L110, L177)<br>• Physical Address (`seo.service.ts` L117–119; `layout.data.ts` L43, L67; `contact.data.ts` L71, L116, L119, L138, L183, L186)<br>• Hero Image filenames/widths (`home.data.ts` L73, L200; `home-page.component.ts` L19–35; `seo.service.ts` L15 `DEFAULT_OG_IMAGE` & L73 preload `imagesrcset`) |
| **Should Remain Hardcoded** | • `DEFAULT_WEB3FORMS_CONFIG.endpoint` (`'https://api.web3forms.com/submit'`)<br>• Route definitions in `src/app/app.routes.ts` and `src/app/app.routes.server.ts` (`RenderMode.Prerender`)<br>• `provideClientHydration(withIncrementalHydration())` in `src/app/app.config.ts` and existing `@defer` boundaries (`main-layout.component.ts`, `home-page.component.ts`)<br>• SCSS tokens (`src/styles/abstracts/_variables.scss`) and static `i18n/*.data.ts` bundles (avoids runtime config HTTP latency) |
| **Unused / Residual Scaffolding** | • `src/app/app.ts` L11 (`protected readonly title = signal('winsco')`) unused by `src/app/app.html`<br>• `src/app/app.scss` (`0 B` empty file)<br>• `src/server.ts` & `angular.json` L37–39 `"security": { "allowedHosts": [] }` (used only for Angular build/prerender/Node SSR; not deployed on OVH Apache shared hosting)<br>• `README.md` still contains generic Angular CLI instructions |
| **Production Build Settings** | `angular.json`: `"outputMode": "static"`, `"outputHashing": "all"`, initial bundle budget `500kB` warn / `1MB` error (`src/` currently builds cleanly at ~`338 kB` raw). No `src/environments/` layer is needed unless staging/dev keys diverge later. |

---

## 7. Hosting Configuration Checklist (OVH Shared Hosting)

### 7.1 Upload Scope & Directory Mapping

- [ ] Run clean production build (`npm run build`) after setting final Web3Forms key and replacing assets.
- [ ] **Upload contents of `dist/winsco/browser/` ONLY** to the OVH Multisite document root mapped to `winsco.ly` / `www.winsco.ly` (typically `/www` or domain subfolder).
- [ ] **Do NOT upload** `dist/winsco/server/`, `src/`, `node_modules/`, `package.json`, or test files.
- [ ] Verify your SFTP/FTP client uploads hidden dotfiles — confirm **`.htaccess`** is present inside the OVH webroot alongside `en/`, `ar/`, `assets/`, `404.html`, `robots.txt`, `sitemap.xml`, `favicon.ico`, `index.html`, and `index.csr.html` (`.htaccess` intercepts root `/` with `HTTP 301` → `/en/` before `index.html` fallback).

### 7.2 Settings Already Configured vs Settings to Verify on OVH

| Hosting Setting | Already Configured in `public/.htaccess`? | Must Verify / Enable on OVH Account |
|---|---|---|
| **Root `/` Redirect to `/en/`** | Yes (`RewriteRule ^$ /en/ [R=301,L]`) | Verify `mod_rewrite` executes `.htaccess` in live OVH Multisite folder |
| **Trailing-Slash Normalization** | Yes (`RewriteCond %{REQUEST_FILENAME} -d` → `301 /$1/`) & `DirectorySlash On` | Test `https://www.winsco.ly/en/about` returns `301` → `/en/about/` |
| **Directory Listing Protection** | Yes (`Options -Indexes`) | Confirm asset folders (`/assets/images/`) return `403`, not file listings |
| **Custom 404 Handling** | Yes (`ErrorDocument 404 /404.html` + `RewriteRule ^ - [R=404,L]` for unknown paths) | Confirm `/en/does-not-exist/` returns **HTTP `404`** (not `200`) and displays `404.html` *(Note: `public/404.html` L12 still uses `#2479A8` on `.code`; update to `#1E6A94` if strict AA contrast is desired there)* |
| **MIME Types** | Yes (`mod_mime`: `.avif`, `.webp`, `.woff2`, `.svg`) | Verify live response `Content-Type` headers return `image/avif`, `image/webp`, `font/woff2` |
| **Gzip Compression** | Yes (`mod_deflate`: html, css, js, svg, xml, txt) | Verify `Content-Encoding: gzip` on `https://www.winsco.ly/en/` and main `.js`/`.css` |
| **Cache-Control Headers** | Yes (`mod_headers`: `1y` immutable on hashed JS/CSS, `30d` on fonts/images, `5m` on HTML/XML/TXT) | Verify OVH CDN (if enabled) does not override `must-revalidate` on `.html` |
| **SSL / HTTPS Certificate** | **No** (server/DNS-level) | Provision/verify valid SSL certificate in OVH Multisite for both `winsco.ly` and `www.winsco.ly` |
| **HTTP → HTTPS & Apex Redirect** | **No** (intentionally omitted from `.htaccess` to keep local HTTP QA working) | Enable HTTPS force-redirect & `winsco.ly` → `https://www.winsco.ly` canonical redirect (via OVH Multisite/SSL or post-SSL `.htaccess` rules tested on live OVH) |
| **DNS / MX Safety** | N/A | **Do not modify MX, SPF, DKIM, or DMARC records** if updating web records or domain settings |

---

## 8. Pre-Launch Verification Checklist (Before Uploading)

- [ ] Provision official Web3Forms access key and configure `DEFAULT_WEB3FORMS_CONFIG.accessKey` in `src/app/core/config/web3forms.config.ts`.
- [ ] Verify Web3Forms recipient email inbox (`winsco.infos@winsco.ly` or updated inbox) in Web3Forms dashboard.
- [ ] Obtain WINSCO management approval for all hardcoded company info, phone `+218 91 111 10 17`, email `winsco.infos@winsco.ly`, address `Gargaresh Road, km 7, Tripoli, Libya`, mission, 24/7 claim, country list, 10 services, and cited standards (`API` / `ASNT-NDT`).
- [ ] **Replace** Getty-watermarked `public/assets/images/about-inspection.webp` & `.avif` (`2244976312`).
- [ ] **Replace** `public/assets/img/logo.svg` (`PLACEHOLDER WORDMARK`) and verify footer/dark-bg styling (check `.site-footer .brand` vs `.site-footer .brand img` in `_global.scss` L780).
- [ ] **Replace** default Angular `public/favicon.ico`.
- [ ] Replace or get written client approval on `rig-inspection.*` (visible `"AM"` coveralls logo), `hero-platform.*`, `inspection-service.*`, and `octg-threads.*`.
- [ ] Re-run full local verification after final asset/key edits:
  - `npm test -- --watch=false` (all specs passing)
  - `npx tsc --noEmit -p tsconfig.app.json` (exit `0`)
  - `npm run build` (`Prerendered 11 static routes`)
  - Confirm `0` watermarked images and `0` external image/font dependencies.

---

## 9. Post-Deployment Verification Checklist (Live `https://www.winsco.ly`)

- [ ] **Domain & HTTPS**: Confirm `http://winsco.ly`, `https://winsco.ly`, `http://www.winsco.ly`, and `https://www.winsco.ly` all resolve over HTTPS to `https://www.winsco.ly/en/` with valid SSL certificate and no mixed-content warnings.
- [ ] **All 10 Prerendered Routes**: Open `/en/`, `/en/about/`, `/en/services/`, `/en/quality-standards/`, `/en/contact/`, `/ar/`, `/ar/about/`, `/ar/services/`, `/ar/quality-standards/`, `/ar/contact/` — confirm HTTP `200`, correct language/RTL, zero broken images, and working EN ↔ AR switching.
- [ ] **Routing & 404**: Confirm `/en/about` redirects (`301`) to `/en/about/`, `/sitemap.xml` & `/robots.txt` return `200`, and `/en/invalid-test-route/` returns **HTTP `404`** with styled `404.html`.
- [ ] **Compression, MIME & Cache Headers**: Run `curl -I -H "Accept-Encoding: gzip"` on `/en/`, a `.js` chunk, `.avif`, `.webp`, and `.woff2` to verify `Content-Encoding: gzip` (text), exact MIME types, and `Cache-Control`.
- [ ] **Live Contact Form Test (EN & AR)**: Submit a real test enquiry on `/en/contact/` and `/ar/contact/`, verify HTTP `200` from `https://api.web3forms.com/submit`, confirm `"Thank you"` / `"شكرًا لك"` appears **only** on real confirmation, and verify delivery in WINSCO's inbox (including spam folder check).
- [ ] **SEO & Structured Data**: Validate live `https://www.winsco.ly/en/` and `/en/services/` in Schema Markup Validator / Google Rich Results Test, plus social link preview debuggers for `og:image`.
- [ ] **Search Engines**: Verify domain ownership in Google Search Console (via OVH DNS `TXT` record), submit `https://www.winsco.ly/sitemap.xml`, and optionally repeat in Bing Webmaster Tools.
- [ ] **Production Lighthouse**: Run Mobile & Desktop Lighthouse against live `https://www.winsco.ly/en/` and `/ar/` to confirm Performance, Accessibility (`100`), Best Practices (`100`), and SEO (`100`) on OVH edge latency.

---

## 10. Remaining Blockers Summary

1. **No Web3Forms access key configured** (`src/app/core/config/web3forms.config.ts` → `accessKey: ''`) — contact form cannot submit online enquiries until configured.
2. **Watermarked Getty image shipped in About page** (`public/assets/images/about-inspection.{webp,avif}`, visible `gettyimages` watermark ID `2244976312`) — legal/visual blocker.
3. **Placeholder logo SVG & default Angular favicon** (`public/assets/img/logo.svg` marked `PLACEHOLDER WORDMARK`, `public/favicon.ico` default Angular badge).
4. **Unconfirmed company data & temporary stock imagery** (`rig-inspection.*` shows unrelated `"AM"` coveralls; phone/email/address/credentials/service scope awaiting WINSCO sign-off).
5. **Live OVH environment unverified** (SSL certificate, HTTPS/www redirects, dotfile `.htaccess` execution, compression, and live Web3Forms delivery can only be confirmed during actual deployment).

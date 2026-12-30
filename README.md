# PCC Guest Wi-Fi — Captive Portal Landing Page

## ⚠️ Important: This page does not grant internet access

This repository contains **only the front-end interface** for the Guest
Wi-Fi captive portal. It does **not** authenticate devices, does **not**
communicate with the wireless controller, and does **not** grant network
access on its own. Real connectivity requires PCC MIS to integrate this
page with the wireless controller / captive portal platform (see
[Integration Points](#integration-points-for-pcc-mis) below).

## Project Purpose

A clean, mobile-first, culturally respectful landing page shown to
guests before they receive Wi-Fi access at the Polynesian Cultural
Center. It welcomes visitors, highlights one PCC promotional section,
presents Guest Wi-Fi Terms of Use, requires explicit agreement, and
provides an "Accept and Connect" action for the controller to handle.

Built with plain HTML5, CSS3, and vanilla JavaScript — no frameworks,
no CDNs, no external fonts, no trackers or analytics, no build step.
**This is a deliberate choice, not an oversight** — see
[Why No Build Tooling](#why-no-build-tooling-tailwind-bundlers-etc) below.

## File Structure

```
pcc-guest-wifi/
├── index.html          Page markup and structure
├── styles.css           All styling (CSS variables, layout, responsive rules)
├── script.js            Checkbox/button/timer logic, DEVELOPMENT_MODE handling
├── i18n.js               Translation dictionaries + language switcher logic
├── frame-guard.js        Clickjacking JS fallback (see Security Notes)
├── README.md            This file
└── assets/
    ├── README.md         Asset requirements and specs
    ├── pcc2.jpg                  Header logo (in use)
    ├── kap.png                   "Continue Your PCC Journey" image (in use)
    └── pcc-guest-background.jpg  Hero background photo (still to be supplied)
```

Note: the "Follow & Review Us" icons (Facebook, Instagram, X, Google,
Tripadvisor, Yelp, Trustpilot) are inlined directly as `<svg>` markup in
`index.html` — see [Icons](#icons) below for where they came from and
how to update them.

## How to Preview Locally

No build step or server is required.

1. Open `index.html` directly in a browser, **or**
2. Serve the folder locally for a more realistic environment:

   ```bash
   npx http-server . -p 8080
   ```

   or, with Python:

   ```bash
   python -m http.server 8080
   ```

   Then visit `http://localhost:8080`.

The page works fully offline — no internet connection is required to
preview it, since no external resources are loaded.

## Replacing the Logo and Background Image

- Logo: replace `assets/pcc2.jpg` (referenced in `index.html`,
  `.hero__logo`).
- Background: replace `assets/pcc-guest-background.jpg` (referenced in
  `styles.css`, `.hero__media`) — this one is still a placeholder and
  needs a real scenic PCC photo.
- Promo image: replace `assets/kap.png` (referenced in `index.html`,
  `.promo__image`).

See `assets/README.md` for recommended dimensions and optimization
guidance.

## Updating Promotional Text and URL

Located in `index.html`, inside the `<section class="card promo">`
block ("Continue Your PCC Journey"):

- Update the paragraph text to reflect current activities, dining,
  shopping, or events.
- Update the `href` on the "Explore PCC" link (currently a placeholder
  pointing to `https://www.polynesia.com/`) to the approved marketing
  destination.

## Integration Points for PCC MIS

All controller-specific code is isolated and clearly commented in
`index.html` inside the `<form id="captive-portal-form">` block:

| Placeholder | Location | Purpose |
|---|---|---|
| `CAPTIVE_PORTAL_ACTION_URL` | `form action="..."` | Replace with the controller's login/authentication endpoint. |
| `REDIRECT_URL` | hidden input `name="redirect_url"` | Replace with the controller-supplied post-auth redirect target. Ideally this should point back to this page with `?connected=1` appended (see [Connected / Session Timer](#connected--session-timer-panel) below) so returning guests land on the timer view. |
| `SESSION_TOKEN` | hidden input `name="session_token"` | Replace with the controller-supplied session/challenge token. |

Additional controller-specific hidden fields (e.g. client MAC, AP MAC,
SSID) can be added as extra `<input type="hidden">` elements in the
same form block. No working authentication logic has been invented —
the wireless controller remains the sole authority on granting access.

## Terms of Use Dialog

The Terms of Use and the acceptance checkbox/button live inside a
native HTML `<dialog>` modal (`#terms-dialog`), not inline in the page
— the "review and accept before you can proceed" pop-up pattern used
by most apps' EULA/Terms screens. This uses the browser's built-in
`<dialog>` element (`showModal()`/`close()`), not a custom-built modal
library, so focus-trapping, the dimmed backdrop, and Escape-to-close
all come for free with zero extra JS.

- The dialog **opens automatically** shortly after page load (see
  `openTermsDialog()` in `script.js`), unless the page loaded with
  `CONNECTED_QUERY_PARAM` present, in which case the guest already
  authenticated and goes straight to the Connected panel instead.
- Guests can also close it (× button or Escape) and reopen it later
  via the "Connect to Wi-Fi" button that stays on the page
  (`#connect-panel-prompt`).
- Submitting the form inside the dialog with the checkbox checked
  closes the dialog and shows the Connected panel — the same
  `showConnectedState()` logic as before, just relocated.
- On session expiry, clicking **Reconnect** resets the form and
  **reopens the dialog automatically** — re-accepting Terms is treated
  as part of reconnecting, matching how many real controllers require
  re-authentication after a session times out.

## Connected / Session Timer Panel

After a guest accepts the terms, the "Connect to Wi-Fi" card switches
to a "You're Connected" view with a live countdown timer and a
depleting progress bar — the same pattern used at airport and mall
guest Wi-Fi kiosks. This is a **display-only convenience for guests**;
it does not create, extend, or enforce network access in any way. The
wireless controller is the only system that actually controls when a
session ends.

Constants in `script.js` control this:

```js
var SESSION_DURATION_MINUTES = 60;
var CONNECTED_QUERY_PARAM = "connected";
var POST_CONNECT_AUTO_REDIRECT = true;
var POST_CONNECT_REDIRECT_URL = "https://www.polynesia.com/";
var POST_CONNECT_REDIRECT_DELAY_SECONDS = 6;
```

- **`SESSION_DURATION_MINUTES`** (currently 60, i.e. 1 hour) — the
  countdown length shown to guests. Set this to match whatever session
  duration the wireless controller actually enforces, so the on-screen
  timer stays accurate. If the controller's real session length
  changes, update this value to match.
- **`CONNECTED_QUERY_PARAM`** — if the page loads with this query
  string parameter present (e.g.
  `https://.../index.html?connected=1`), the connected/timer view is
  shown automatically instead of the Terms dialog. Point
  `REDIRECT_URL` at this page with that param once the controller
  actually authenticates the guest, so a real (non-demo) connection
  also lands on the timer view.
- **`POST_CONNECT_AUTO_REDIRECT`** / **`POST_CONNECT_REDIRECT_URL`** /
  **`POST_CONNECT_REDIRECT_DELAY_SECONDS`** — once the Connected panel
  shows, the page displays a short visible countdown ("Redirecting to
  polynesia.com in 6s…") with a "Continue Now" button, then
  auto-navigates the browser to `POST_CONNECT_REDIRECT_URL`. This is
  **separate from** the controller's own `REDIRECT_URL`: the
  controller's redirect brings the guest back to *this* page first (so
  this page's own JS can actually run the countdown/timer), and this
  second, page-level redirect then sends them onward to PCC's real
  site. Set `POST_CONNECT_AUTO_REDIRECT = false` to disable this
  entirely and just leave guests on the Connected panel indefinitely,
  or change the URL/delay to whatever PCC prefers.

  **Worth knowing:** because this redirect fires only ~6 seconds after
  connecting, most guests will only see the Connected panel (and the
  session timer, Follow & Review links, etc.) very briefly before
  leaving this page entirely — the countdown itself keeps running
  conceptually, but nothing on *this* page is visible to
  track it once they've navigated away. If PCC would rather guests
  linger on the Connected panel longer before moving on, increase
  `POST_CONNECT_REDIRECT_DELAY_SECONDS` or set
  `POST_CONNECT_AUTO_REDIRECT = false`.

In `DEVELOPMENT_MODE`, submitting the form shows the Connected panel
(and triggers the same auto-redirect) immediately, so the full flow —
countdown, low-time warning color, "session ended" / Reconnect state,
and the redirect — can be reviewed without any controller integration.
Note this means repeatedly testing the accept flow in dev mode will
also repeatedly navigate away to polynesia.com after ~6 seconds; click
"Continue Now" if you want that to happen immediately instead of
waiting, or temporarily set `POST_CONNECT_AUTO_REDIRECT = false` while
iterating on the page itself.

Because the page intentionally avoids cookies and `localStorage` (see
Security Notes), the countdown does not persist across a page refresh
or new tab — it simply restarts. This matters less now that guests are
typically redirected away within seconds of connecting anyway, but is
worth knowing if `POST_CONNECT_AUTO_REDIRECT` is disabled and they do
linger on this page.

## Language Switcher / Translations

A language switcher sits in the hero, below the subtitle (English,
日本語, 한국어, 中文, Español). It's pure client-side — no page reload,
no server, no build step:

- All translatable strings live in `i18n.js`, in the `TRANSLATIONS`
  object, keyed by language code then by a dotted key
  (e.g. `"hero.title"`).
- Every translatable element in `index.html` carries a
  `data-i18n="key"` (for visible text) or `data-i18n-aria="key"` (for
  an `aria-label`) attribute. Switching languages just sweeps the page
  and replaces each tagged element's text/label — see
  `applyTranslations()` in `i18n.js`.
- `document.documentElement.lang` updates with the selection, so
  screen readers pronounce the page correctly in each language.
- Session-timer clock formatting (e.g. "3:45 PM") uses the browser's
  built-in `Intl`/`toLocaleTimeString` API matched to the active
  language, not a hand-rolled formatter — so it follows each locale's
  own time convention automatically.
- **No language preference is remembered** between page loads —
  every guest sees English by default and picks again if needed. This
  is intentional: the project's security requirements rule out cookies
  and `localStorage`, and it matches how a shared kiosk device (an
  airport terminal, say) resets between users anyway.

**Translation quality — read before publishing:** the ja/ko/zh/es
translations, *including the translated Terms of Use*, are
machine-assisted drafts, not certified legal translations. The English
Terms of Use already carries a "DRAFT, needs Legal/Privacy/MIS/
Marketing approval" banner; every non-English language shows an
*additional* banner ("this translation hasn't been professionally
reviewed — the English version is authoritative") for exactly this
reason. Do not remove that second banner until a certified translator
and PCC Legal have signed off on each language's Terms wording.

To add a language: add a block to `TRANSLATIONS` in `i18n.js` (every
key that exists in the `en` block should exist there too — a missing
key silently falls back to English rather than breaking, but should
still be filled in before publishing), add a matching entry to
`LOCALE_TAGS` for clock formatting, and add one `<button>` to
`.lang-switch` in `index.html`.

## Follow & Review Links

Inside the "Connected" panel (not before — see below) is a "Follow &
Review Us" block linking to PCC's social profiles and review pages:

| Platform | Purpose | Where to update |
|---|---|---|
| Facebook, Instagram, X | Follow links | `href` on each `.social__link` in the "Follow" group, `index.html` |
| Google, Tripadvisor, Yelp, Trustpilot | Review links | `href` on each `.social__link` in the "Leave a Review" group, `index.html` |

**Why this section lives inside the Connected panel, not earlier on
the page:** these links point off-site, and a guest has no working
internet access to actually follow them until they're *actually*
connected — putting them earlier (e.g. next to the Terms) would mean
half of them silently fail to load for anyone who taps them before
finishing the accept flow.

**Note on the Google review link:** rather than a raw Google search
results URL copied from a browser address bar, the Google icon links
to `https://www.google.com/search?q=pcc+laie` — a clean, stable
query. Search URLs copied directly from a browser session (with
`ei=`, `ved=`, `uact=`, `client=`, `biw=`/`bih=` parameters) embed
that browser's own session tokens and viewport size; some of those
tokens are short-lived anti-automation checks, and reusing one across
thousands of different guest devices risks the link breaking or
tripping Google's bot detection over time. The clean query form
reaches the same PCC business panel reliably and doesn't expose
anyone's personal browsing session.

## Plan Your Visit — Quick Links

A "Plan Your Visit" card sits between the promo card and Connection
Information, linking out to six of PCC's own official `polynesia.com`
FAQ pages, plus a Customer Care phone/email line:

| Link | Destination |
|---|---|
| Hours of Operation | `polynesia.com/faq/hours-of-operation` |
| Directions & Parking | `polynesia.com/faq/direction-and-parking` |
| Island Villages | `polynesia.com/faq/island-villages` |
| Ticket Information | `polynesia.com/faq/ticket-information` |
| Guest Services | `polynesia.com/faq/guest-services` |
| Accessibility | `polynesia.com/faq/disabilities` |

All six were confirmed live on `polynesia.com` (not guessed) as of
August 2026. This section deliberately **links out rather than
duplicating content** (e.g. it doesn't hardcode "Open 9am–6pm" on this
page) — PCC Marketing/MIS own those pages, and this way the guest
portal never goes stale relative to them.

The phone number and email shown under the links
(`800-367-7060` / `customercare@polynesia.com`) are PCC's published
Customer Care contact, independently verified via two sources (not
invented) — see the `tel:`/`mailto:` links on `.quicklinks__contact`
in `index.html` if either ever changes.

**"Get the PCC App"** (inside the Connected panel, alongside Follow &
Review) currently points to `https://qrco.de/bel477` — replace this
`href` on `.connected__app-link` in `index.html` if the app's
distribution link ever changes.

**Report Network Abuse** (in the footer, next to the Privacy Policy
link) is currently a placeholder: `mailto:MIS_SECURITY_CONTACT_EMAIL`.
This is intentionally *not* the general Customer Care address above —
it should route to whoever on PCC MIS actually monitors network
security/abuse reports. **Do not ship this placeholder to
production** — replace it with a real, monitored address as part of
the deployment checklist below.

## Icons

The seven brand icons (Facebook, Instagram, X, Google, Tripadvisor,
Yelp, Trustpilot) are inlined directly as `<svg>` elements in
`index.html` — self-hosted, no runtime dependency, no external
requests, fully compliant with the page's CSP.

They were sourced once, at authoring time, from the
[`simple-icons`](https://www.npmjs.com/package/simple-icons) npm
package (MIT-licensed, official/accurate brand marks) and copied in as
static path data. **There is no `package.json`, `node_modules`, or
build step in this project** — npm was only ever a one-time local tool
to fetch the SVGs, never something the deployed page or PCC MIS need
to install or run.

To update an icon later (e.g. a brand refreshes its logo): in any
machine with Node/npm, run:

```bash
npm install simple-icons
node -e "console.log(require('simple-icons').siFacebook.path)"
```

...and swap the `<path d="...">` value inside the matching
`<svg class="...">` block in `index.html`. Hover/focus colors per
platform live in `styles.css` under "Follow & review links"
(`.social__link--facebook:hover`, etc.) if a brand color changes too.

## Why No Build Tooling (Tailwind, bundlers, etc.)

This project intentionally stays framework-free, bundler-free, and
build-step-free, even though npm was used once (locally, at authoring
time only) to fetch icon SVGs — see [Icons](#icons) above. A few
reasons this was a deliberate choice rather than an oversight:

- **PCC MIS needs to maintain this without a Node toolchain.** The
  original brief for this page explicitly asked for code "easy for
  PCC MIS staff to maintain" — plain HTML/CSS/JS files that can be
  edited directly and dropped onto a wireless controller stay true to
  that. A Tailwind/bundler pipeline would mean MIS needs Node
  installed, needs to run a build command after every edit, and needs
  to know which generated output file actually gets deployed — real
  new failure modes for a team that just wants to tweak some copy.
- **Captive portal controllers serve static files.** Cisco ISE, Aruba
  ClearPass, Meraki, Ubiquiti, etc. all expect a small set of static
  HTML/CSS/JS/image files uploaded directly — there's no Node runtime
  on the controller to build anything, so a bundler would only ever
  be a local dev-time step producing the same kind of static output
  this project already ships.
- **The page already has a consistent design-token system** (CSS
  custom properties for color/spacing/radius in `styles.css`), which
  is the main benefit Tailwind would otherwise bring — adopting it now
  would mean rewriting every class in `index.html` for no functional
  gain, with real regression risk on a page that's already been
  tested across breakpoints, languages, and accessibility tools.

If a future redesign genuinely needs component reuse across many pages
(not just this one), revisit this decision then — for a single static
captive portal page, plain CSS stays the lower-risk, easier-to-maintain
choice.

## How DEVELOPMENT_MODE Works

In `script.js`:

```js
var DEVELOPMENT_MODE = true;
```

- **`true` (default):** form submission is intercepted client-side.
  No network request is sent. The page instead shows:
  _"Demo accepted. Controller integration is still required."_ and
  immediately displays the "Connected" session timer panel. Use this
  during development, design review, and internal demos.
- **`false`:** the form submits normally via HTTP POST to whatever URL
  is set in `CAPTIVE_PORTAL_ACTION_URL`. Only switch this to `false`
  after PCC MIS has replaced the action URL, redirect URL, and session
  token placeholders with real, working controller values.

## Captive Portal Deployment Checklist

- [ ] **CRITICAL:** Replace `CAPTIVE_PORTAL_ACTION_URL` with the controller's real endpoint, **and** if that endpoint is on a different origin than this page, update the CSP's `form-action` in `index.html` to allow it — otherwise the browser silently blocks the form submission (see Security Notes → Security Audit)
- [ ] Replace `REDIRECT_URL` and `SESSION_TOKEN` placeholder values (or remove/replace with controller-required fields)
- [ ] Add any additional hidden fields required by the controller (MAC address, SSID, etc.)
- [ ] Set `DEVELOPMENT_MODE = false` in `script.js`
- [ ] Set `SESSION_DURATION_MINUTES` in `script.js` to match the controller's real session length (currently 60)
- [ ] Confirm `REDIRECT_URL` sends returning guests back with `?connected=1` (or update `CONNECTED_QUERY_PARAM` to match whatever the controller actually appends)
- [ ] Confirm `POST_CONNECT_REDIRECT_URL` and `POST_CONNECT_REDIRECT_DELAY_SECONDS` in `script.js` are set the way PCC actually wants (currently polynesia.com after 6s) — or set `POST_CONNECT_AUTO_REDIRECT = false` if PCC decides against auto-redirecting guests away from this page
- [ ] Replace `MIS_SECURITY_CONTACT_EMAIL` in the footer's "Report Network Abuse" link with a real, monitored address
- [ ] Confirm the "Get the PCC App" link (`https://qrco.de/bel477`) still resolves correctly
- [ ] Supply the remaining approved asset (`assets/pcc-guest-background.jpg`) — see `assets/README.md`
- [ ] Confirm HTTPS is served by the controller/portal host
- [ ] Confirm security headers are set at the server level (see Security Notes)
- [ ] Test full guest connection flow end-to-end on the live controller
- [ ] Re-test accessibility and responsive layout after final assets are in place

## Browser / Device Test Checklist

- [ ] iPhone Safari (portrait and landscape)
- [ ] Android Chrome (portrait and landscape)
- [ ] iPad / Android tablet
- [ ] Desktop Chrome, Firefox, Edge, Safari
- [ ] Layout at 320px, 375px, 768px, and 1440px widths
- [ ] Slow/throttled network (page should still render fully, since all assets are local)
- [ ] Each language renders without layout breakage (CJK text runs shorter/longer than English and can wrap differently)
- [ ] Terms dialog opens/closes correctly (uses native `<dialog>` — supported in Safari 15.4+, Chrome 37+, Edge 79+, Firefox 98+; all current guest devices should be well within range, but worth confirming on the oldest devices PCC expects to see)

## Accessibility Checklist

- [ ] Semantic HTML landmarks (`header`, `main`, `footer`, `section`)
- [ ] Visible keyboard focus states on all interactive elements
- [ ] WCAG-friendly color contrast (verify final asset colors don't reduce contrast)
- [ ] Labels properly associated with checkbox via `for`/`id`
- [ ] Touch targets at least ~44–48px (checkbox, button)
- [ ] Meaningful `alt` text on logo and promotional image
- [ ] `aria-live` status region announces demo/success messages
- [ ] Terms of Use container is reachable and scrollable via keyboard (`tabindex="0"`)
- [ ] Page has a descriptive `<title>` and meta description
- [ ] `<html lang>` updates to match the active language when the switcher is used
- [ ] Language switcher buttons are keyboard-reachable and expose `aria-pressed` state
- [ ] Terms dialog traps focus while open and returns focus sensibly on close (native `<dialog>` handles this — verify it still holds after any future markup changes inside the dialog)
- [ ] Terms dialog is closable via Escape and the × button, and reachable again afterward via the "Connect to Wi-Fi" button
- [ ] Language switcher is reachable while the Terms dialog is open, not just from the hero (the dialog has its own copy — `showModal()` makes everything outside a `<dialog>` inert, so the hero's copy alone would be unreachable the moment the dialog auto-opens)
- [ ] Redirect countdown ("Redirecting to polynesia.com in Ns…") does not use `aria-live` — it updates every second for up to `POST_CONNECT_REDIRECT_DELAY_SECONDS`, and a live region there would re-announce it that many times in a row
- [ ] All interactive controls meet the ~44px touch-target minimum, including the dialog's × close button and the "Continue Now" redirect-skip button

## Security Notes

### Security Audit (August 2026)

This project was audited for common web vulnerabilities. Results:

- **SQL injection: not applicable.** This project has no database and
  no backend/server-side code of any kind — everything is static
  HTML/CSS/JS served as-is. Any SQL-related risk lives entirely on the
  wireless controller's own backend, which is outside this project's
  files and this audit's reach.
- **XSS (DOM injection): checked, clean.** Grepped the entire codebase
  for every common injection sink — `innerHTML`, `outerHTML`,
  `insertAdjacentHTML`, `document.write`, `eval()`, `new Function()`,
  `javascript:` URIs. Zero matches in actual code. Every piece of
  dynamic text (translations, the countdown timer, status messages) is
  set via `.textContent`, never raw HTML.
- **Tabnabbing: checked, clean.** Every `target="_blank"` link
  (Follow & Review icons, quick links, footer links, the app link)
  carries `rel="noopener noreferrer"` — verified programmatically
  against every anchor tag in `index.html`, no exceptions.
- **Unwanted network calls: checked, clean.** Grepped for `fetch`,
  `XMLHttpRequest`, `WebSocket`, `sendBeacon` — zero matches. This page
  makes no network requests of its own; every third-party destination
  is a guest-initiated link click, never something the page calls on
  its own.
- **Clickjacking: hardened.** The CSP's `frame-ancestors 'none'`
  directive is present but browsers ignore `frame-ancestors` when
  delivered via `<meta>` (it only works as a real HTTP response
  header — a known, unfixable limitation of static HTML, already
  noted in the CSP comment). Since this page can't guarantee the
  controller will add that header, `frame-guard.js` now runs first,
  before any content renders, and breaks the page out of any iframe
  it's loaded into as a JS-level fallback.
- **Referrer leakage: hardened.** Added `<meta name="referrer"
  content="no-referrer">` — previously, clicking any outbound link
  would send this page's own URL to the destination by browser
  default; if a production deployment's `REDIRECT_URL` or
  `SESSION_TOKEN` ever ends up reflected in this page's own URL, this
  stops it from leaking to Facebook, Google, Yelp, etc.
- **CSP tightened.** Added `object-src 'none'` (blocks
  `<object>`/`<embed>`/legacy plugins) and `frame-src 'none'` (this
  page embeds no iframes of its own) — pure attack-surface reduction,
  since neither was ever used here.
- **Found and flagged — real deployment gotcha:** the CSP's
  `form-action 'self'` will **silently block** the captive-portal form
  submission once `CAPTIVE_PORTAL_ACTION_URL` is replaced with a real
  (near-certainly cross-origin) controller endpoint. This isn't a new
  bug introduced by anything above — it was already latent — but it's
  now called out prominently in `index.html` right above the CSP meta
  tag and again right at the `<form>` itself, since it would otherwise
  look like "the Accept and Connect button silently does nothing" with
  no visible error during real deployment. See [Captive Portal
  Deployment Checklist](#captive-portal-deployment-checklist).
- No inline JavaScript; no `eval()`; no third-party or remote scripts
- No inline `style=""` attributes either — the CSP's `style-src 'self'`
  blocks those the same way it blocks inline scripts, so all dynamic
  visual states (timer bar width, per-brand hover colors, etc.) are
  driven by CSS classes and the JS `.style` CSSOM API (which CSP does
  not restrict), never by writing a `style` attribute into markup
- No cookies, no `localStorage`, no analytics or trackers
- No personal information (name, email, phone) is collected on this page
- All external links (including Follow & Review, quick links, and the
  footer) use `rel="noopener noreferrer"` and open in a new tab
- No dynamic HTML insertion is performed anywhere (no `innerHTML` with
  unsanitized input) — verified by audit, not just by design intent
- **Server-side recommendation:** this page should be served over
  HTTPS, with standard security headers configured at the web
  server/controller level, e.g. `Strict-Transport-Security`,
  `X-Content-Type-Options: nosniff`, and `X-Frame-Options: DENY` (or
  the equivalent real HTTP `Content-Security-Policy: frame-ancestors`
  header — see Clickjacking above for why the `<meta>` version isn't
  sufficient on its own). These cannot be set via static HTML and must
  be configured server-side.
- **What this audit does *not* cover, and can't:** guest
  authentication, session security, RADIUS/802.1X, WPA encryption, and
  the physical/network security of the access points themselves all
  live on infrastructure this project has no access to. This page's
  client-side checkbox/button logic is a UX convenience only — it does
  not perform authentication and does not itself grant, restrict, or
  secure network access. Calling this page "secure" should never be
  read as a claim that the underlying network is secure; that's a
  separate review PCC MIS needs to own.

## Required Approvals Before Go-Live

- [ ] **PCC Legal / Privacy** — review and approve final Terms of Use wording (English) and any data-processing language
- [ ] **PCC Legal, per language** — approve certified translations of the Terms of Use for ja/ko/zh/es before removing each language's "unreviewed translation" banner (see [Language Switcher / Translations](#language-switcher--translations))
- [ ] **PCC MIS** — confirm controller integration, security headers, HTTPS, and network configuration
- [ ] **PCC Marketing** — approve promotional copy, images, the "Explore PCC" destination URL, and the Follow/Review links and handles
- [ ] **PCC Management** — final sign-off before deployment to production wireless controllers

## What PCC-Specific Information Is Still Required

- Final approved background photo (`assets/pcc-guest-background.jpg`)
- Confirmation that the logo (`assets/pcc2.jpg`) and promo image (`assets/kap.png`) currently in use are approved for guest-facing publication
- Approved promotional copy and destination URL for "Explore PCC" (currently `https://www.polynesia.com/`)
- Confirmation that the social/review handles currently wired up are correct and PCC-official: Facebook, Instagram, X, Google, Tripadvisor, Yelp, Trustpilot (see [Follow & Review Links](#follow--review-links))
- A real, monitored email address for the "Report Network Abuse" footer link (currently a placeholder — see [Plan Your Visit — Quick Links](#plan-your-visit--quick-links))
- Confirmation the "Get the PCC App" link (`https://qrco.de/bel477`) is the correct, current distribution link
- Legal/Privacy-approved final Terms of Use wording (English), plus certified translations for ja/ko/zh/es
- Wireless controller's action URL, redirect URL, session token format, and any additional required hidden fields
- The controller's real guest session duration, to set `SESSION_DURATION_MINUTES` accurately

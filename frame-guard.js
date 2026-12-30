/* ==========================================================================
   PCC Guest Wi-Fi — Captive Portal Landing Page
   Clickjacking defense-in-depth.

   The CSP's frame-ancestors directive (in index.html) is the primary
   defense against this page being embedded in a hostile iframe, but
   browsers ignore frame-ancestors when it's delivered via a <meta>
   tag — it only works as a real HTTP response header, which this
   static page can't set on its own (see README.md Security Notes).

   This is the fallback for when that header either isn't set yet or
   can't be set by whatever serves these files: if this page is ever
   loaded inside a frame, break out of it immediately. Loaded first in
   <head>, before any content renders, so a hostile frame never gets a
   usable view of the real page even briefly.
   ========================================================================== */

(function () {
  "use strict";
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location;
    }
  } catch (e) {
    // Cross-origin framing can throw a SecurityError on window.top
    // access in some browsers rather than just differing — either
    // way, that means we ARE framed, so still attempt to break out.
    window.top.location = window.self.location;
  }
})();

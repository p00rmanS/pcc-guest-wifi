/* ==========================================================================
   PCC Guest Wi-Fi — Captive Portal Landing Page
   Vanilla JS. No external libraries, no eval, no inline scripts.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
     DEVELOPMENT_MODE
     --------------------------------------------------------------
     true  = the form is intercepted; no network request is sent.
             A demo status message is shown instead, and the "Connected"
             timer panel is displayed immediately so the flow can be
             reviewed end-to-end. Use this while the page is being
             built/reviewed, before the wireless controller integration
             is wired up.
     false = the form submits normally to the CAPTIVE_PORTAL_ACTION_URL
             set in index.html. Only set this to false once PCC MIS
             has replaced the action URL, redirect_url, and
             session_token placeholders with real controller values.
     ------------------------------------------------------------------ */
  var DEVELOPMENT_MODE = true;

  /* ------------------------------------------------------------------
     SESSION_DURATION_MINUTES
     --------------------------------------------------------------
     Display-only countdown shown on the "Connected" panel, purely so
     guests can see at a glance that access is time-limited (the same
     pattern used at airport / mall guest Wi-Fi kiosks). This value
     does NOT create, extend, or enforce a real session — the wireless
     controller is the sole authority on when access actually ends.
     Set this to match whatever session length the controller actually
     enforces, so what guests see here stays accurate.
     ------------------------------------------------------------------ */
  var SESSION_DURATION_MINUTES = 60;

  /* ------------------------------------------------------------------
     CONNECTED_QUERY_PARAM
     --------------------------------------------------------------
     If the page loads with this query string param present
     (e.g. "https://.../index.html?connected=1"), the "Connected" timer
     panel is shown automatically on load instead of the Terms dialog.
     Point the controller's REDIRECT_URL at this page with that param
     once authentication actually succeeds, so returning guests land on
     the connected/timer view rather than being shown the Terms again.
     ------------------------------------------------------------------ */
  var CONNECTED_QUERY_PARAM = "connected";

  /* ------------------------------------------------------------------
     POST_CONNECT_AUTO_REDIRECT / POST_CONNECT_REDIRECT_URL /
     POST_CONNECT_REDIRECT_DELAY_SECONDS
     --------------------------------------------------------------
     Once a guest is shown the "Connected" panel, the page can
     auto-navigate them on to PCC's real site after a short, visible
     countdown (with a "Continue Now" button to skip the wait). This is
     separate from — and layered on top of — the controller's own
     REDIRECT_URL: the controller's redirect brings the guest back to
     THIS page (so this page's own JS can run and show the countdown/
     timer), and this second redirect then sends them onward.

     Set POST_CONNECT_AUTO_REDIRECT = false to disable this entirely
     and just leave guests on the Connected panel. Change
     POST_CONNECT_REDIRECT_URL to point anywhere else PCC prefers.
     ------------------------------------------------------------------ */
  var POST_CONNECT_AUTO_REDIRECT = true;
  var POST_CONNECT_REDIRECT_URL = "https://www.polynesia.com/";
  var POST_CONNECT_REDIRECT_DELAY_SECONDS = 20;

  function init() {
    var dialog = document.getElementById("terms-dialog");
    var openTermsButton = document.getElementById("open-terms-button");
    var closeTermsButton = document.getElementById("terms-dialog-close");
    var connectPrompt = document.getElementById("connect-panel-prompt");
    var form = document.getElementById("captive-portal-form");
    var checkbox = document.getElementById("agree-checkbox");
    var connectButton = document.getElementById("connect-button");
    var errorMessage = document.getElementById("agree-error");
    var statusMessage = document.getElementById("form-status");
    var connectedPanel = document.getElementById("connect-panel-connected");
    var timerBlock = document.getElementById("connected-timer");
    var timerBarFill = document.getElementById("timer-bar-fill");
    var timerReadout = document.getElementById("timer-readout");
    var timerEndClock = document.getElementById("timer-end-clock");
    var timerExpired = document.getElementById("timer-expired");
    var reconnectButton = document.getElementById("reconnect-button");
    var redirectNote = document.getElementById("redirect-note");
    var redirectText = document.getElementById("redirect-text");
    var redirectNowButton = document.getElementById("redirect-now-button");

    if (
      !dialog ||
      !openTermsButton ||
      !closeTermsButton ||
      !connectPrompt ||
      !form ||
      !checkbox ||
      !connectButton ||
      !errorMessage ||
      !statusMessage ||
      !connectedPanel ||
      !timerBlock ||
      !timerBarFill ||
      !timerReadout ||
      !timerEndClock ||
      !timerExpired ||
      !reconnectButton ||
      !redirectNote ||
      !redirectText ||
      !redirectNowButton
    ) {
      return;
    }

    var countdownIntervalId = null;
    var redirectIntervalId = null;
    var originalTitle = document.title;
    var i18n = window.PCC_I18N || { t: function (key) { return key; }, getLocaleTag: function () { return "en-US"; } };

    function updateButtonState() {
      var agreed = checkbox.checked;
      connectButton.disabled = !agreed;
      connectButton.setAttribute("aria-disabled", String(!agreed));

      if (agreed) {
        errorMessage.hidden = true;
      }
    }

    function formatClock(date) {
      // Uses the browser's built-in Intl API (no external library) so the
      // clock format matches the currently selected language's convention
      // (e.g. 24-hour style where that's the norm).
      try {
        return date.toLocaleTimeString(i18n.getLocaleTag(), {
          hour: "numeric",
          minute: "2-digit"
        });
      } catch (e) {
        return date.toLocaleTimeString();
      }
    }

    function formatCountdown(totalSeconds) {
      var minutes = Math.floor(totalSeconds / 60);
      var seconds = totalSeconds % 60;
      var secondsText = seconds < 10 ? "0" + seconds : String(seconds);
      return minutes + ":" + secondsText;
    }

    function stopCountdown() {
      if (countdownIntervalId !== null) {
        window.clearInterval(countdownIntervalId);
        countdownIntervalId = null;
      }
    }

    function stopRedirectCountdown() {
      if (redirectIntervalId !== null) {
        window.clearInterval(redirectIntervalId);
        redirectIntervalId = null;
      }
    }

    function openTermsDialog() {
      if (typeof dialog.showModal === "function") {
        if (!dialog.open) {
          dialog.showModal();
        }
      } else {
        // Very old browsers without <dialog> support: fall back to
        // just revealing it inline rather than leaving guests stuck
        // with no way to reach the Terms/Accept button at all.
        dialog.setAttribute("open", "");
      }
    }

    function closeTermsDialog() {
      if (typeof dialog.close === "function" && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }

    function redirectHost(url) {
      try {
        return new URL(url).hostname;
      } catch (e) {
        return url;
      }
    }

    function startPostConnectRedirect() {
      stopRedirectCountdown();

      if (!POST_CONNECT_AUTO_REDIRECT) {
        redirectNote.hidden = true;
        return;
      }

      redirectNote.hidden = false;
      var remaining = POST_CONNECT_REDIRECT_DELAY_SECONDS;
      var host = redirectHost(POST_CONNECT_REDIRECT_URL);

      function tick() {
        var template = i18n.t("connected.redirecting");
        redirectText.textContent = template
          .replace("{host}", host)
          .replace("{sec}", String(remaining));

        if (remaining <= 0) {
          stopRedirectCountdown();
          window.location.href = POST_CONNECT_REDIRECT_URL;
          return;
        }
        remaining -= 1;
      }

      tick();
      redirectIntervalId = window.setInterval(tick, 1000);
    }

    function showExpired() {
      stopCountdown();
      stopRedirectCountdown();
      timerBlock.hidden = true;
      timerExpired.hidden = false;
      reconnectButton.hidden = false;
      reconnectButton.focus();
      document.title = originalTitle;
    }

    function tickCountdown(endTime) {
      var remainingMs = endTime - Date.now();

      if (remainingMs <= 0) {
        timerReadout.textContent = "0:00";
        timerBarFill.style.width = "0%";
        showExpired();
        return;
      }

      var remainingSeconds = Math.ceil(remainingMs / 1000);
      var totalSeconds = SESSION_DURATION_MINUTES * 60;
      var percentRemaining = Math.max(
        0,
        Math.min(100, (remainingSeconds / totalSeconds) * 100)
      );

      timerReadout.textContent = formatCountdown(remainingSeconds);
      timerBarFill.style.width = percentRemaining + "%";
      timerBarFill.setAttribute(
        "data-warning",
        String(percentRemaining <= 20)
      );
      document.title =
        formatCountdown(remainingSeconds) + " " + i18n.t("connected.titleSuffix") + " · " + originalTitle;
    }

    function showConnectedState() {
      closeTermsDialog();
      connectPrompt.hidden = true;
      connectedPanel.hidden = false;
      timerBlock.hidden = false;
      timerExpired.hidden = true;
      reconnectButton.hidden = true;

      var endTime = Date.now() + SESSION_DURATION_MINUTES * 60 * 1000;
      timerEndClock.textContent = formatClock(new Date(endTime));

      tickCountdown(endTime);
      stopCountdown();
      countdownIntervalId = window.setInterval(function () {
        tickCountdown(endTime);
      }, 1000);

      startPostConnectRedirect();
    }

    function resetToForm() {
      stopCountdown();
      stopRedirectCountdown();
      connectedPanel.hidden = true;
      connectPrompt.hidden = false;
      checkbox.checked = false;
      updateButtonState();
      statusMessage.textContent = "";
      statusMessage.dataset.state = "";
      document.title = originalTitle;

      // Drop the connected query param so a page refresh doesn't
      // immediately re-trigger the connected view.
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.delete(CONNECTED_QUERY_PARAM);
        window.history.replaceState(null, "", url.toString());
      }

      openTermsDialog();
    }

    checkbox.addEventListener("change", updateButtonState);
    updateButtonState();

    openTermsButton.addEventListener("click", openTermsDialog);
    closeTermsButton.addEventListener("click", closeTermsDialog);
    reconnectButton.addEventListener("click", resetToForm);
    redirectNowButton.addEventListener("click", function () {
      stopRedirectCountdown();
      window.location.href = POST_CONNECT_REDIRECT_URL;
    });

    form.addEventListener("submit", function (event) {
      if (!checkbox.checked) {
        event.preventDefault();
        errorMessage.hidden = false;
        checkbox.focus();
        return;
      }

      if (DEVELOPMENT_MODE) {
        event.preventDefault();
        statusMessage.textContent = i18n.t("status.demoAccepted");
        statusMessage.dataset.state = "success";
        showConnectedState();
        return;
      }

      /*
        PRODUCTION MODE
        The form will submit normally to the action URL configured in
        index.html (CAPTIVE_PORTAL_ACTION_URL). No client-side
        authentication logic exists here or should be added here —
        the wireless controller is the sole authority on granting
        network access. The "Connected" timer panel (and the
        subsequent auto-redirect to POST_CONNECT_REDIRECT_URL above)
        is shown later, on a subsequent page load, once the controller
        redirects the guest back here with CONNECTED_QUERY_PARAM
        present.
      */
      statusMessage.textContent = i18n.t("status.connecting");
      statusMessage.dataset.state = "";
    });

    // Auto-show the connected/timer view if the controller has
    // redirected the guest back here after a real successful login;
    // otherwise open the Terms dialog automatically shortly after
    // load, the same "review and accept before proceeding" pattern
    // used by most app EULA/Terms prompts.
    var params = new URLSearchParams(window.location.search);
    if (params.has(CONNECTED_QUERY_PARAM)) {
      showConnectedState();
    } else {
      openTermsDialog();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

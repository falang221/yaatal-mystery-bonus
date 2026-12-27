/**
 * Studio Yaatal Pro — Lead Magnet capture & instant PDF unlock.
 *
 * To connect your real email provider (MailerLite, Brevo, Formspree, ConvertKit):
 * Paste your JSON/form POST endpoint URL into `EMAIL_ENDPOINT` below.
 * When empty, visitors still immediately unlock the free PDF with zero broken UX.
 */
const LEAD_CONFIG = {
  EMAIL_ENDPOINT: "", // e.g. "https://formspree.io/f/xxxxxxxx"
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("lead-form");
  const emailInput = document.getElementById("lead-email");
  const submitBtn = document.getElementById("lead-submit");
  const unlockBox = document.getElementById("unlock-box");
  const statusEl = document.getElementById("lead-status");

  if (!form || !emailInput || !unlockBox) return;

  const lang = document.documentElement.lang || "en";
  const messages = {
    en: {
      sending: "Unlocking your bonus pack...",
      success: "Your free printable Bonus Pack is ready below!",
      invalid: "Please enter a valid email address.",
    },
    fr: {
      sending: "Déblocage de votre pack bonus...",
      success: "Votre pack bonus gratuit est prêt ci-dessous !",
      invalid: "Veuillez saisir une adresse e-mail valide.",
    },
  };
  const msg = messages[lang.startsWith("fr") ? "fr" : "en"];

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = (emailInput.value || "").trim();
    if (!email || !email.includes("@")) {
      if (statusEl) statusEl.textContent = msg.invalid;
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (statusEl) statusEl.textContent = msg.sending;

    if (LEAD_CONFIG.EMAIL_ENDPOINT) {
      try {
        await fetch(LEAD_CONFIG.EMAIL_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            email,
            lang,
            source: window.location.pathname,
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (_err) {
        // Still unlock bonus PDF so readers are never blocked by network hiccups.
      }
    }

    try {
      localStorage.setItem("yaatal_bonus_email", email);
    } catch (_err) {
      // ignore storage errors
    }

    if (statusEl) statusEl.textContent = msg.success;
    unlockBox.classList.add("visible");
    if (submitBtn) submitBtn.disabled = false;
  });
});

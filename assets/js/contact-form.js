(function () {
  var form = document.getElementById("contact-form");
  if (!form || form.dataset.bound) return;
  form.dataset.bound = "1";

  var MSG = {
    required: "Tämä kenttä on pakollinen.",
    email: "Anna kelvollinen sähköpostiosoite.",
    interest: "Valitse vähintään yksi aihe.",
    privacy: "Kyselyn lähettämiseksi on hyväksyttävä tietosuojaseloste.",
    success: "Kiitos! Kyselysi on vastaanotettu. Otamme sinuun pian yhteyttä.",
    mailto: "Avasimme sähköpostiohjelmasi. Lähetä viesti, jotta kyselysi tavoittaa meidät. Jos ikkuna ei avautunut, kirjoita osoitteeseen ",
    error: "Valitettavasti kyselyn lähettäminen ei onnistunut. Yritä uudelleen tai kirjoita osoitteeseen ",
    sending: "Lähetetään…",
    mailLink: "Lähetä sähköpostina"
  };

  var labels = {
    full_name: "Nimi",
    company: "Yritys",
    email: "Sähköposti",
    phone: "Puhelin",
    prospect_type: "Profiili",
    interest: "Kiinnostuksen kohteet",
    message: "Kuvaus",
    quantity_range: "Laitteiden määrä",
    timeline: "Aikataulu",
    privacy_consent: "Tietosuojasuostumus",
    marketing_consent: "Markkinointisuostumus"
  };

  var optionLabel = {};
  form.querySelectorAll("select option, .choice").forEach(function (el) {
    if (el.tagName === "OPTION" && el.value) optionLabel[el.value] = el.textContent.trim();
    if (el.classList && el.classList.contains("choice")) {
      var inp = el.querySelector("input");
      var span = el.querySelector("span");
      if (inp && span) optionLabel[inp.value] = span.textContent.trim();
    }
  });

  var wrap = form.closest(".contact-form-wrap") || form.parentElement;
  var submitBtn = form.querySelector('button[type="submit"]');
  var okBox = wrap.querySelector(".form-status-ok");
  var errBox = wrap.querySelector(".form-status-err");
  var defaultSubmit = submitBtn ? submitBtn.textContent : "";

  function hideStatuses() {
    okBox.hidden = true;
    errBox.hidden = true;
    okBox.textContent = "";
    errBox.textContent = "";
  }
  function showOk(t) { hideStatuses(); okBox.hidden = false; okBox.textContent = t; }
  function showErr(t) { hideStatuses(); errBox.hidden = false; errBox.textContent = t; }

  function fieldErrorEl(name) {
    var field = form.querySelector('[name="' + name + '"]');
    if (name === "interest" || name === "privacy_consent") {
      var custom = form.querySelector('.field-error[data-for="' + name + '"]');
      if (custom) return custom;
    }
    if (!field) return null;
    var wrap = field.closest(".field") || field.closest("label") || field.parentElement;
    return wrap ? wrap.querySelector(".field-error") : null;
  }
  function clearErrors() {
    form.querySelectorAll(".field-error").forEach(function (el) {
      el.hidden = true;
      el.textContent = "";
    });
    form.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.removeAttribute("aria-invalid");
    });
  }
  function setError(name, msg) {
    var el = fieldErrorEl(name);
    if (el) { el.hidden = false; el.textContent = msg; }
    var field = form.querySelector('[name="' + name + '"]');
    if (field) field.setAttribute("aria-invalid", "true");
  }

  function interests() {
    return Array.prototype.map.call(
      form.querySelectorAll('input[name="interest"]:checked'),
      function (c) { return c.value; }
    );
  }

  function validate() {
    clearErrors();
    var ok = true;
    function need(name, msg) {
      var el = form.elements[name];
      var val = el && String(el.value || "").trim();
      if (!val) { setError(name, msg || MSG.required); ok = false; }
      return val;
    }
    need("full_name");
    need("company");
    var email = need("email");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", MSG.email); ok = false;
    }
    need("prospect_type");
    if (!interests().length) { setError("interest", MSG.interest); ok = false; }
    if (!form.elements.privacy_consent.checked) {
      setError("privacy_consent", MSG.privacy); ok = false;
    }
    return ok;
  }

  function payload() {
    var p = {
      lead_type: "quote",
      source: "tektelic.fi",
      full_name: form.elements.full_name.value.trim(),
      company: form.elements.company.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      prospect_type: form.elements.prospect_type.value,
      interest: interests(),
      message: form.elements.message.value.trim(),
      quantity_range: form.elements.quantity_range.value,
      timeline: form.elements.timeline.value,
      privacy_consent: form.elements.privacy_consent.checked,
      marketing_consent: form.elements.marketing_consent.checked,
      page_url: window.location.href,
      referrer_url: document.referrer || ""
    };
    return p;
  }

  function lab(val) { return optionLabel[val] || val; }

  function mailtoBody(p) {
    var lines = [
      "Tarjouspyyntö sivuston tektelic.fi kautta",
      "",
      labels.full_name + ": " + p.full_name,
      labels.company + ": " + p.company,
      labels.email + ": " + p.email,
      labels.phone + ": " + (p.phone || "—"),
      labels.prospect_type + ": " + lab(p.prospect_type),
      labels.interest + ": " + (p.interest.map(lab).join(", ") || "—"),
      labels.message + ": " + (p.message || "—"),
      labels.quantity_range + ": " + (p.quantity_range ? lab(p.quantity_range) : "—"),
      labels.timeline + ": " + (p.timeline ? lab(p.timeline) : "—"),
      labels.privacy_consent + ": kyllä",
      labels.marketing_consent + ": " + (p.marketing_consent ? "kyllä" : "ei"),
      "Sivu: " + p.page_url
    ];
    return lines.join("\r\n");
  }

  function utm(name) {
    try { return new URLSearchParams(window.location.search).get(name) || null; } catch (e) { return null; }
  }

  function dbRow(p) {
    function nn(v) { v = (v == null ? "" : String(v)).trim(); return v ? v : null; }
    return {
      submission_id: submissionId,
      site: "tektelic.fi",
      lang: "fi",
      full_name: p.full_name,
      company: p.company,
      email: p.email,
      phone: nn(p.phone),
      prospect_type: nn(p.prospect_type),
      interest: p.interest,
      message: nn(p.message) && p.message.slice(0, 5000),
      quantity_range: nn(p.quantity_range),
      timeline: nn(p.timeline),
      privacy_consent: p.privacy_consent === true,
      marketing_consent: p.marketing_consent === true,
      page_url: nn(p.page_url) && p.page_url.slice(0, 2000),
      referrer_url: nn(p.referrer_url) && p.referrer_url.slice(0, 2000),
      utm_source: utm("utm_source"),
      utm_medium: utm("utm_medium"),
      utm_campaign: utm("utm_campaign"),
      user_agent: (navigator.userAgent || "").slice(0, 500) || null
    };
  }

  function mailtoFallback(p, emailTo, prefix) {
    var href = "mailto:" + encodeURIComponent(emailTo)
      + "?subject=" + encodeURIComponent("Tarjouspyyntö (tektelic.fi)")
      + "&body=" + encodeURIComponent(mailtoBody(p));
    showErr((prefix || "") + MSG.error + emailTo + ".");
    var a = document.createElement("a");
    a.href = href;
    a.textContent = MSG.mailLink;
    errBox.appendChild(document.createTextNode(" "));
    errBox.appendChild(a);
  }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); crypto.getRandomValues(b);
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
    return h.slice(0,8)+"-"+h.slice(8,12)+"-"+h.slice(12,16)+"-"+h.slice(16,20)+"-"+h.slice(20);
  }
  var submissionId = uuid();

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    hideStatuses();
    if (!validate()) {
      var first = form.querySelector("[aria-invalid], .field-error:not([hidden])");
      if (first) (first.closest(".field") || first).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    // Honeypot: pretend success, do not send.
    if ((form.elements.website && form.elements.website.value || "").trim()) {
      form.hidden = true;
      showOk(MSG.success);
      return;
    }
    var p = payload();
    var endpoint = (form.dataset.endpoint || "").trim();
    var emailTo = (form.dataset.email || "").trim();

    if (!endpoint) {
      var href = "mailto:" + encodeURIComponent(emailTo)
        + "?subject=" + encodeURIComponent("Tarjouspyyntö (tektelic.fi)")
        + "&body=" + encodeURIComponent(mailtoBody(p));
      window.location.href = href;
      showOk(MSG.mailto + emailTo + ".");
      return;
    }

    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = MSG.sending; }
    var anonKey = (form.dataset.anonKey || "").trim();
    var headers = {
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    };
    if (anonKey) {
      headers.apikey = anonKey;
      // Legacy JWT keys also go in Authorization; new sb_publishable_ keys use apikey only.
      if (anonKey.indexOf("sb_") !== 0) headers.Authorization = "Bearer " + anonKey;
    }
    fetch(endpoint, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(dbRow(p))
    }).then(function (res) {
      // 409 = same submission_id already stored (double click): treat as success.
      if (!res.ok && res.status !== 409) throw new Error("HTTP " + res.status);
      form.hidden = true;
      showOk(MSG.success);
    }).catch(function () {
      mailtoFallback(p, emailTo);
    }).finally(function () {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = defaultSubmit; }
    });
  });
})();

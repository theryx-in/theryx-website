(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }


  // Scroll reveal — Home page sections appear only after you scroll to
  // them, and the previous section fades away as it leaves the top.
  var revealEls = document.querySelectorAll('.reveal');
  function revealCheck() {
    var vh = window.innerHeight;
    revealEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom <= vh * 0.2) {
        // scrolled past — fade the previous section away
        el.classList.add('passed');
        el.classList.remove('visible');
      } else if (r.top < vh * 0.75 && r.bottom > vh * 0.2) {
        // in view — show it
        el.classList.add('visible');
        el.classList.remove('passed');
      } else {
        // not reached yet — stay hidden
        el.classList.remove('visible');
        el.classList.remove('passed');
      }
    });
  }
  if (revealEls.length) {
    var revealTicking = false;
    function revealOnScroll() {
      if (revealTicking) return;
      revealTicking = true;
      requestAnimationFrame(function () { revealCheck(); revealTicking = false; });
    }
    window.addEventListener('scroll', revealOnScroll, { passive: true });
    window.addEventListener('resize', revealOnScroll);
    window.addEventListener('touchmove', revealOnScroll, { passive: true });
    window.addEventListener('load', revealCheck);
    revealCheck();
  }

  // Pre-select product on the contact form (e.g., contact.html?product=digimark)
  var params = new URLSearchParams(window.location.search);
  var product = params.get('product');
  var select = document.getElementById('interest');
  if (product && select) {
    select.value = product;
  }

  // Contact form validation + success panel.
  // NOTE: this validates in the browser and records the enquiry in this
  // browser session only (window.__theryxEnquiries). It does NOT send the
  // enquiry to Theryx — there is no form endpoint / inbox connected yet.
  // Before go-live, wire the submit handler to a real form endpoint for
  // enquire@theryx.in (e.g. Netlify Forms, Formspree, or the email provider)
  // and update the success text. Do not present an enquiry as received
  // by Theryx until that endpoint is live.
  var form = document.getElementById('contact-form');
  if (!form) return;

  var fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    message: document.getElementById('message')
  };
  var summary = document.getElementById('form-error-summary');
  var success = document.getElementById('form-success');

  function setError(key, on) {
    var input = fields[key];
    var err = document.getElementById('error-' + key);
    if (!input || !err) return;
    err.classList.toggle('visible', !!on);
    input.classList.toggle('error', !!on);
    input.setAttribute('aria-invalid', on ? 'true' : 'false');
  }

  function validate() {
    var errors = [];
    var name = fields.name.value.trim();
    var email = fields.email.value.trim();
    var phoneDigits = fields.phone.value.replace(/\D/g, '');
    var message = fields.message.value.trim();

    var nameOk = name.length >= 2;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    var phoneOk = phoneDigits.length === 0 || (phoneDigits.length >= 7 && phoneDigits.length <= 15);
    var messageOk = message.length >= 10;

    setError('name', !nameOk);
    setError('email', !emailOk);
    setError('phone', !phoneOk);
    setError('message', !messageOk);

    if (!nameOk) errors.push('Full name (at least 2 characters)');
    if (!emailOk) errors.push('a valid email address');
    if (!phoneOk) errors.push('a valid phone number (7–15 digits, if given)');
    if (!messageOk) errors.push('a message of at least 10 characters');

    if (errors.length) {
      summary.textContent = 'Please fix the following: ' + errors.join('; ') + '.';
      summary.classList.add('visible');
    } else {
      summary.textContent = '';
      summary.classList.remove('visible');
    }
    return { ok: errors.length === 0, name: name, email: email, message: message };
  }

  Object.keys(fields).forEach(function (key) {
    fields[key].addEventListener('input', function () { setError(key, false); });
    fields[key].addEventListener('blur', function () { validate(); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var result = validate();
    if (!result.ok) {
      var firstBad = form.querySelector('.form-input.error, .form-textarea.error');
      if (firstBad) firstBad.focus();
      return;
    }
    var ref = 'THX-' + new Date().getFullYear() + '-' +
      String(Math.floor(100 + Math.random() * 900));
    var enquiry = {
      ref: ref,
      name: result.name,
      email: result.email,
      phone: fields.phone.value.trim(),
      organisation: document.getElementById('org').value.trim(),
      interest: select ? select.value : '',
      message: result.message,
      at: new Date().toISOString()
    };
    // Session-only record — NOT sent to Theryx. See note above.
    window.__theryxEnquiries = window.__theryxEnquiries || [];
    window.__theryxEnquiries.push(enquiry);

    document.getElementById('success-ref').textContent = ref;
    document.getElementById('success-email').textContent = result.email;
    var prodLabel = select && select.options[select.selectedIndex]
      ? select.options[select.selectedIndex].textContent : '';
    document.getElementById('success-product').textContent = prodLabel;
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  var again = document.getElementById('send-another');
  if (again) {
    again.addEventListener('click', function () {
      form.reset();
      if (product && select) select.value = product;
      Object.keys(fields).forEach(function (key) { setError(key, false); });
      summary.textContent = '';
      summary.classList.remove('visible');
      success.hidden = true;
      form.hidden = false;
      fields.name.focus();
    });
  }
})();

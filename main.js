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



  // Pre-select product on the contact form (e.g., contact.html?product=digimark)
  var params = new URLSearchParams(window.location.search);
  var product = params.get('product');
  var select = document.getElementById('interest');
  if (product && select) {
    select.value = product;
  }

  // Contact form validation + submit.
  // Wired to Web3Forms (free, 250 submissions/month): the form POSTs to
  // https://api.web3forms.com/submit and the enquiry is emailed to
  // enquire@theryx.in. The access key is public by design — Web3Forms
  // describes it as an alias for the inbox address, not a secret.
  // The success panel is shown only after the endpoint confirms receipt;
  // on failure the form stays visible with an error message.
  var form = document.getElementById('contact-form');
  if (!form) return;

  var submitBtn = form.querySelector('button[type="submit"]');
  var submitBtnLabel = submitBtn ? submitBtn.textContent : '';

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

  // Clear a field's error as the user types. Errors are shown only after
  // the user clicks Send (validate() on submit) — never while drafting.
  Object.keys(fields).forEach(function (key) {
    fields[key].addEventListener('input', function () { setError(key, false); });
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
    var prodLabel = select && select.options[select.selectedIndex]
      ? select.options[select.selectedIndex].textContent : '';
    var enquiry = {
      ref: ref,
      name: result.name,
      email: result.email,
      phone: fields.phone.value.trim(),
      organisation: document.getElementById('org').value.trim(),
      interest: prodLabel,
      message: result.message,
      at: new Date().toISOString()
    };

    // Send the enquiry to enquire@theryx.in via Web3Forms.
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }
    var fd = new FormData();
    fd.append('access_key', '7de60295-f674-441c-8788-798b96b827bd');
    fd.append('subject', 'New enquiry from theryx.in — ' + prodLabel + ' — ' + ref);
    fd.append('from_name', result.name);
    fd.append('replyto', result.email);
    fd.append('name', result.name);
    fd.append('email', result.email);
    fd.append('phone', enquiry.phone);
    fd.append('organisation', enquiry.organisation);
    fd.append('interest', prodLabel);
    fd.append('message', result.message);
    fd.append('reference', ref);

    fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtnLabel;
        }
        if (!data || !data.success) {
          summary.textContent = 'Something went wrong sending your message. Please try again, or email enquire@theryx.in directly.';
          summary.classList.add('visible');
          return;
        }
        document.getElementById('success-ref').textContent = ref;
        document.getElementById('success-email').textContent = result.email;
        document.getElementById('success-product').textContent = prodLabel;
        form.hidden = true;
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'start' });
      })
      .catch(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtnLabel;
        }
        summary.textContent = 'Something went wrong sending your message. Please try again, or email enquire@theryx.in directly.';
        summary.classList.add('visible');
      });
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

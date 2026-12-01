
// WINSCO — minimal UI behaviour (no dependencies)
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Enquiry form: client-side validation + demo feedback.
  // Production: set action="https://api.web3forms.com/submit" and the access key.
  var form = document.querySelector('form[data-enquiry]');
  if (form) {
    form.setAttribute('novalidate', 'novalidate');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('has-error'); });
      form.querySelectorAll('[required]').forEach(function (el) {
        if (!el.value.trim() || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value))) {
          valid = false;
          el.closest('.field').classList.add('has-error');
        }
      });
      var status = form.querySelector('.form-status');
      if (!valid) { status.classList.remove('is-visible'); return; }
      status.classList.add('is-visible');
      status.innerHTML = status.dataset.success;
      form.reset();
    });
  }
})();

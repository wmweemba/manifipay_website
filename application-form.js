/* ManifiPay loan application — modal logic.
   Steps, per-step validation, conditional fields, the live
   repayment preview (same RATE/maths as calculator.js), and the
   submit flow against the (not-yet-live) NdalamaHub endpoint. */
(function () {
  var RATE = 0.25; // flat 25% over the 30-day term — must match calculator.js

  var overlay   = document.getElementById('application-modal-overlay');
  var modal     = document.getElementById('application-modal');
  var form      = document.getElementById('application-form');
  if (!overlay || !modal || !form) return;

  var closeBtn      = document.getElementById('modal-close-btn');
  var backBtn        = document.getElementById('modal-back-btn');
  var nextBtn         = document.getElementById('modal-next-btn');
  var submitBtn      = document.getElementById('modal-submit-btn');
  var exitWarning     = document.getElementById('modal-exit-warning');
  var exitCancelBtn  = document.getElementById('modal-exit-cancel');
  var exitConfirmBtn = document.getElementById('modal-exit-confirm');

  var steps = Array.prototype.slice.call(form.querySelectorAll('.form-step'));
  var progressSteps = Array.prototype.slice.call(document.querySelectorAll('.modal-progress-step'));

  var employmentStatusEl = document.getElementById('form-employment-status');
  var employerField      = document.getElementById('form-employer-field');
  var employerInput      = document.getElementById('form-employer-name');

  var loanPurposeEl       = document.getElementById('form-loan-purpose');
  var loanPurposeOtherField = document.getElementById('form-loan-purpose-other-field');
  var loanPurposeOtherInput = document.getElementById('form-loan-purpose-other');

  var loanAmountInput = document.getElementById('form-loan-amount');
  var previewBox       = document.getElementById('repayment-preview');
  var previewInterest  = document.getElementById('repayment-preview-interest');
  var previewTotal     = document.getElementById('repayment-preview-total');

  var confirmationSection = document.getElementById('application-confirmation');
  var confirmationRef     = document.getElementById('confirmation-ref-value');

  var currentStep = 1;
  var lastFocusedTrigger = null;

  function fmt(n) {
    return 'K' + Math.round(n).toLocaleString('en-US');
  }

  /* ---------------- step navigation ---------------- */

  function showStep(n) {
    currentStep = n;
    steps.forEach(function (el) {
      el.hidden = Number(el.dataset.step) !== n;
    });
    progressSteps.forEach(function (el) {
      var stepNum = Number(el.dataset.stepIndicator);
      el.classList.toggle('is-active', stepNum === n);
      el.classList.toggle('is-complete', stepNum < n);
    });
    backBtn.hidden = n === 1;
    nextBtn.hidden = n === steps.length;
    submitBtn.hidden = n !== steps.length;

    var firstField = steps[n - 1].querySelector('input, select');
    if (firstField) firstField.focus();
  }

  function fieldsForStep(n) {
    return Array.prototype.slice.call(steps[n - 1].querySelectorAll('input, select'));
  }

  function validateStep(n) {
    var valid = true;
    fieldsForStep(n).forEach(function (field) {
      if (field.disabled || field.hidden || field.closest('[hidden]')) {
        field.removeAttribute('aria-invalid');
        return;
      }
      if (field.hasAttribute('required') && !field.value.trim()) {
        field.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        field.removeAttribute('aria-invalid');
      }
    });

    // Conditional requirements not expressed via the `required` attribute alone.
    if (n === 2 && employmentStatusEl.value === 'employed' && !employerInput.value.trim()) {
      employerInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    if (n === 3 && loanPurposeEl.value === 'other' && !loanPurposeOtherInput.value.trim()) {
      loanPurposeOtherInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    return valid;
  }

  nextBtn.addEventListener('click', function () {
    if (!validateStep(currentStep)) return;
    showStep(currentStep + 1);
  });
  backBtn.addEventListener('click', function () {
    showStep(currentStep - 1);
  });

  /* ---------------- conditional fields ---------------- */

  employmentStatusEl.addEventListener('change', function () {
    var isEmployed = employmentStatusEl.value === 'employed';
    employerField.hidden = !isEmployed;
    if (!isEmployed) {
      employerInput.value = '';
      employerInput.removeAttribute('aria-invalid');
    }
  });

  loanPurposeEl.addEventListener('change', function () {
    var isOther = loanPurposeEl.value === 'other';
    loanPurposeOtherField.hidden = !isOther;
    if (!isOther) {
      loanPurposeOtherInput.value = '';
      loanPurposeOtherInput.removeAttribute('aria-invalid');
    }
  });

  /* ---------------- live repayment preview ---------------- */

  function updatePreview() {
    var amount = Number(loanAmountInput.value);
    if (!amount || amount <= 0) {
      previewBox.hidden = true;
      return;
    }
    var interest = amount * RATE;
    var total = amount + interest;
    previewInterest.textContent = fmt(interest);
    previewTotal.textContent = fmt(total);
    previewBox.hidden = false;
  }
  loanAmountInput.addEventListener('input', updatePreview);

  /* ---------------- open / close ---------------- */

  function hasProgress() {
    return currentStep > 1;
  }

  function openModal(prefillAmount, triggerEl) {
    lastFocusedTrigger = triggerEl || document.activeElement;
    form.reset();
    showStep(1);
    employerField.hidden = true;
    loanPurposeOtherField.hidden = true;
    previewBox.hidden = true;
    exitWarning.hidden = true;

    if (prefillAmount) {
      loanAmountInput.value = prefillAmount;
      updatePreview();
    }

    overlay.hidden = false;
    document.addEventListener('keydown', onKeydown);
    var firstField = document.getElementById('form-full-name');
    if (firstField) firstField.focus();
  }

  function closeModalForce() {
    overlay.hidden = true;
    exitWarning.hidden = true;
    document.removeEventListener('keydown', onKeydown);
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function attemptClose() {
    if (hasProgress()) {
      exitWarning.hidden = false;
      exitCancelBtn.focus();
    } else {
      closeModalForce();
    }
  }

  closeBtn.addEventListener('click', attemptClose);
  overlay.addEventListener('mousedown', function (e) {
    if (e.target === overlay) attemptClose();
  });
  exitCancelBtn.addEventListener('click', function () {
    exitWarning.hidden = true;
  });
  exitConfirmBtn.addEventListener('click', closeModalForce);

  function onKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (!exitWarning.hidden) {
        closeModalForce();
      } else {
        attemptClose();
      }
      return;
    }
    if (e.key === 'Tab') trapFocus(e);
  }

  function trapFocus(e) {
    var focusable = modal.querySelectorAll(
      'input, select, button, [href]'
    );
    focusable = Array.prototype.filter.call(focusable, function (el) {
      return !el.disabled && el.offsetParent !== null;
    });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------------- triggers ---------------- */

  var headerApplyBtn = document.getElementById('header-apply-btn');
  var calcApplyBtn   = document.getElementById('calc-apply');
  var applyCtaBtn    = document.getElementById('apply-cta-btn');
  var calcRange      = document.getElementById('calc-range');

  if (headerApplyBtn) {
    headerApplyBtn.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(null, headerApplyBtn);
    });
  }
  if (applyCtaBtn) {
    applyCtaBtn.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(null, applyCtaBtn);
    });
  }
  if (calcApplyBtn) {
    calcApplyBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var amount = calcRange ? calcRange.value : null;
      openModal(amount, calcApplyBtn);
    });
  }

  /* ---------------- submit ---------------- */

  function generateMockReference() {
    // PLACEHOLDER reference number, generated client-side because the
    // real NdalamaHub endpoint isn't live yet. Once it is, the reference
    // number must come from the backend response instead.
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var code = '';
    for (var i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return 'MP-' + code;
  }

  function buildPayload() {
    return {
      full_name: document.getElementById('form-full-name').value.trim(),
      nrc_number: document.getElementById('form-nrc').value.trim(),
      phone: document.getElementById('form-phone').value.trim(),
      email: document.getElementById('form-email').value.trim() || null,
      employment_status: employmentStatusEl.value,
      employer_name: employmentStatusEl.value === 'employed' ? employerInput.value.trim() : null,
      monthly_income: Number(document.getElementById('form-monthly-income').value),
      loan_amount: Number(loanAmountInput.value),
      loan_purpose: loanPurposeEl.value === 'other'
        ? loanPurposeOtherInput.value.trim()
        : loanPurposeEl.value,
      repayment_term_days: 30
    };
  }

  function showConfirmation(referenceNumber) {
    confirmationRef.textContent = referenceNumber;
    confirmationSection.hidden = false;
    confirmationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    var payload = buildPayload();
    submitBtn.disabled = true;

    fetch('/api/loans/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Endpoint returned ' + res.status);
        return res.json();
      })
      .then(function (data) {
        closeModalForce();
        showConfirmation(data.reference_number || generateMockReference());
      })
      .catch(function (err) {
        // ===== MOCK SUBMIT FALLBACK — remove this block once /api/loans/apply is live =====
        // The real NdalamaHub endpoint doesn't exist yet, so any request
        // failure (network error, 404, etc.) is treated as a mocked
        // success: the form proceeds as if it had submitted correctly.
        console.warn('[ManifiPay] /api/loans/apply is not live yet — proceeding with a mocked success response.', err);
        closeModalForce();
        showConfirmation(generateMockReference());
        // ===== END MOCK SUBMIT FALLBACK =====
      })
      .finally(function () {
        submitBtn.disabled = false;
      });
  });
})();

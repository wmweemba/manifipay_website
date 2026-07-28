/* ManifiPay loan application — modal logic.
   Steps, per-step validation, conditional fields, the live
   repayment preview (same RATE/maths as calculator.js), and the
   submit flow.

   Submit flow: the form posts JSON directly to NdalamaHub's public
   intake API (POST /api/public/manifipay/applications), creating a
   reviewable prospect record — no PDF, no email relay. See
   docs/LMS_INTEGRATION_PLAN.md and the authoritative contract at
   ndalamahub_lms_app/docs/INTEGRATION_CONTRACT_MANIFIPAY.md. Submit
   Sentinel has been retired for this form. */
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
  var submitError         = document.getElementById('modal-submit-error');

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
    submitError.hidden = true;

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

  function selectedOptionText(selectEl) {
    return selectEl.options[selectEl.selectedIndex].text;
  }

  // Website collateral categories -> the LMS's fixed enum
  // (vehicle | business_equipment | title_deed | other). Categories with
  // no direct enum match carry their original label in otherDescription,
  // per INTEGRATION_CONTRACT_MANIFIPAY.md.
  function mapCollateralType(value) {
    if (value === 'vehicle' || value === 'business_equipment') return value;
    if (value === 'land_title') return 'title_deed';
    return 'other';
  }

  function buildPayload() {
    var isEmployed = employmentStatusEl.value === 'employed';
    var loanPurpose = loanPurposeEl.value === 'other'
      ? loanPurposeOtherInput.value.trim()
      : selectedOptionText(loanPurposeEl);

    var collateralTypeEl = document.getElementById('form-collateral-type');
    var collateralValue = collateralTypeEl.value;
    var mappedType = mapCollateralType(collateralValue);

    var collateral = {
      type: mappedType,
      description: document.getElementById('form-collateral-description').value.trim()
    };
    if (mappedType === 'other') {
      collateral.otherDescription = selectedOptionText(collateralTypeEl);
    }

    return {
      applicant: {
        fullName: document.getElementById('form-full-name').value.trim(),
        nrc: document.getElementById('form-nrc').value.trim(),
        phone: document.getElementById('form-phone').value.trim(),
        email: document.getElementById('form-email').value.trim(),
        address: document.getElementById('form-address').value.trim(),
        employmentStatus: selectedOptionText(employmentStatusEl),
        employerName: isEmployed ? employerInput.value.trim() : undefined,
        monthlyIncome: Number(document.getElementById('form-monthly-income').value)
      },
      loanRequest: {
        amount: Number(loanAmountInput.value),
        purpose: loanPurpose,
        termDays: 30
      },
      collateral: collateral,
      website: document.getElementById('form-website').value
    };
  }

  function showConfirmation(referenceNumber) {
    confirmationRef.textContent = referenceNumber;
    confirmationSection.hidden = false;
    confirmationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showSubmitError(message) {
    var textEl = document.getElementById('modal-submit-error-text');
    if (textEl && message) textEl.textContent = message;
    submitError.hidden = false;
  }

  var GENERIC_ERROR_MESSAGE = 'Something went wrong sending your application. Please try again, or call us directly at +260 974 579 311.';
  var LMS_INTAKE_URL = 'https://api.ndalamahub.nxhub.online/api/public/manifipay/applications';

  function errorMessageFor(status, data) {
    if (status === 400 && data && Array.isArray(data.errors) && data.errors.length) {
      return data.errors.join(' ');
    }
    if (status === 429) {
      return 'Too many attempts from this connection — please wait a few minutes and try again.';
    }
    return GENERIC_ERROR_MESSAGE;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    submitError.hidden = true;
    submitBtn.disabled = true;

    fetch(LMS_INTAKE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildPayload())
    })
      .then(function (res) {
        return res.json()
          .catch(function () { return null; })
          .then(function (data) {
            if (res.ok && data && data.success) {
              closeModalForce();
              showConfirmation(data.reference);
              return;
            }
            showSubmitError(errorMessageFor(res.status, data));
          });
      })
      .catch(function (err) {
        console.error('[ManifiPay] NdalamaHub intake request failed.', err);
        showSubmitError(GENERIC_ERROR_MESSAGE);
      })
      .finally(function () {
        submitBtn.disabled = false;
      });
  });
})();

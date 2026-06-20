/* ManifiPay loan calculator — progressive enhancement.
   The page renders correctly without this file; it only makes
   the slider recompute the displayed figures live.

   Loan terms (authored): flat 25% interest, 30-day term. */
(function () {
  var RATE = 0.25; // flat 25% over the 30-day term

  var range    = document.getElementById('calc-range');
  if (!range) return;

  var amountEl   = document.getElementById('calc-amount');
  var totalEl    = document.getElementById('calc-total');
  var interestEl = document.getElementById('calc-interest');
  var applyEl    = document.getElementById('calc-apply');

  function fmt(n) {
    return 'K' + Math.round(n).toLocaleString('en-US');
  }

  function update() {
    var amount   = Number(range.value);
    var interest = amount * RATE;
    var total    = amount + interest;

    amountEl.textContent   = fmt(amount);
    totalEl.textContent    = fmt(total);
    interestEl.textContent = fmt(interest);
    applyEl.textContent    = 'Apply for ' + fmt(amount) + ' →';
  }

  range.addEventListener('input', update);
  update();
})();

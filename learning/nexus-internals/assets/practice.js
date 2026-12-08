/* Local teaching feedback only. No network, storage, or completion tracking. */
(() => {
  for (const form of document.querySelectorAll('form.quiz')) {
    const feedback = form.querySelector('[role="status"]');
    const check = form.querySelector('button[type="submit"]');
    if (!feedback || !check) continue;
    check.disabled = false;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const selected = form.querySelector('input[type="radio"]:checked');
      if (!selected) {
        feedback.textContent = 'Choose a prediction first, then check it.';
        feedback.dataset.state = 'retry';
        form.querySelector('input[type="radio"]')?.focus();
        return;
      }
      const correct = selected.dataset.correct === 'true';
      feedback.dataset.state = correct ? 'correct' : 'retry';
      feedback.textContent = `${correct ? 'Correct.' : 'Try again.'} ${selected.dataset.feedback}`;
    });

    form.addEventListener('change', () => {
      if (!feedback.textContent) return;
      feedback.textContent = 'Prediction changed. Check your answer again.';
      delete feedback.dataset.state;
    });

    form.addEventListener('reset', () => {
      feedback.textContent = '';
      delete feedback.dataset.state;
    });
  }

  // Include the explanation text on paper, then restore the learner's disclosure choices.
  let printState = [];
  window.addEventListener('beforeprint', () => {
    printState = Array.from(document.querySelectorAll('details'), (item) => [item, item.open]);
    for (const [item] of printState) item.open = true;
  });
  window.addEventListener('afterprint', () => {
    for (const [item, wasOpen] of printState) item.open = wasOpen;
    printState = [];
  });
})();

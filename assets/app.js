// MyFormConnect: https://myformconnect.io/
// Docs: https://myformconnect.io/docs/getting-started
//
// This page uses progressive enhancement:
// - Forms still work with normal POST submissions.
// - If JS is enabled, we intercept submit and POST via fetch() for nicer UX.
//
// Form UUIDs come from your MyFormConnect dashboard:
// 1) Sign up: https://myformconnect.io/users/sign_up
// 2) Create a form, copy the Form UUID
// 3) Use it in action URL: https://myformconnect.io/f/<FORM_UUID>

function bindAjaxForm(form) {
  const statusEl = form.querySelector('[data-status]');
  const submitBtn = form.querySelector('button[type="submit"]');
  if (!statusEl || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    // Allow normal submission if action is not set.
    const action = form.getAttribute('action') || '';
    if (!action.startsWith('https://myformconnect.io/f/')) return;

    e.preventDefault();

    statusEl.className = 'status';
    statusEl.textContent = 'Submitting…';

    submitBtn.disabled = true;
    const prev = submitBtn.textContent;
    submitBtn.textContent = 'Submitting…';

    try {
      const body = new FormData(form);
      const res = await fetch(action, {
        method: 'POST',
        body,
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      statusEl.className = 'status ok';
      statusEl.textContent = 'Submitted. Check your MyFormConnect dashboard for the submission.';
      form.reset();
    } catch (err) {
      statusEl.className = 'status err';
      statusEl.textContent = 'Submission failed. Please try again.';
      console.error(err);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = prev;
    }
  });
}

for (const form of document.querySelectorAll('form[data-mfc-form]')) {
  bindAjaxForm(form);
}

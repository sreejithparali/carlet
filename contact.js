(function () {
  // Mobile navigation
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.textContent = open ? '×' : '☰';
  });

  document.querySelector('#year').textContent = new Date().getFullYear();

  // Contact form
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  const submit = document.querySelector('#cf-submit');

  // Coming from a vehicle card: contact.html?vehicle=Toyota%20Camry
  const wanted = new URLSearchParams(location.search).get('vehicle');
  if (wanted) {
    form.message.value = 'Hi, I’m interested in renting the ' + wanted.slice(0, 80) + '. Please share availability and rates.';
  }

  function setStatus(text, type) {
    status.textContent = text;
    status.className = 'form-status ' + (type || '');
  }

  function validate() {
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name) return ['Please enter your name.', form.name];
    if (!/^[+()\d\s-]{7,20}$/.test(phone) || phone.replace(/\D/g, '').length < 7)
      return ['Please enter a valid phone number.', form.phone];
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return ['That email address doesn’t look right. You can also leave it empty.', form.email];
    if (message.length < 5) return ['Please write a short message.', form.message];
    return null;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setStatus(problem[0], 'error');
      problem[1].focus();
      return;
    }
    submit.disabled = true;
    setStatus('Sending…', '');
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        form.reset();
        setStatus('Thank you! Your message has been sent. We’ll get back to you soon.', 'success');
      } else {
        setStatus(data.error || 'Sorry, we couldn’t send your message. Please call or email us instead.', 'error');
      }
    } catch (err) {
      setStatus('Sorry, we couldn’t send your message. Please call or email us instead.', 'error');
    } finally {
      submit.disabled = false;
    }
  });
})();

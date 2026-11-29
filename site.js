document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  if (menuButton && menu) {
    const closeMenu = (returnFocus = false) => {
      menu.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      if (returnFocus) menuButton.focus();
    };
    menuButton.addEventListener('click', () => {
      const open = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) closeMenu(true);
    });
    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));
    const desktop = window.matchMedia('(min-width: 901px)');
    desktop.addEventListener('change', () => { if (desktop.matches) closeMenu(); });
  }

  const prepChecks = [...document.querySelectorAll('[data-prep-check]')];
  const prepStatus = document.querySelector('[data-prep-status]');
  prepChecks.forEach((check) => check.addEventListener('change', () => {
    if (prepStatus) prepStatus.textContent = `${prepChecks.filter((item) => item.checked).length} of ${prepChecks.length} ready`;
  }));

  const bookingConfig = document.getElementById('booking-config');
  if (!bookingConfig) return;
  let config;
  try { config = JSON.parse(bookingConfig.textContent); } catch { return; }
  const choices = [...document.querySelectorAll('input[name="service"]')];
  const summary = document.querySelector('[data-booking-summary]');
  const emailButton = document.querySelector('[data-booking-email]');
  const fieldset = document.querySelector('[data-booking-choices]');
  const controls = document.querySelector('[data-booking-controls]');
  const fallback = document.querySelector('[data-booking-fallback]');
  const action = document.querySelector('[data-booking-action]');
  if (!fieldset || !controls || !fallback || !action || !emailButton || !choices.length) return;
  const requested = new URLSearchParams(window.location.search).get('service');
  const requestedChoice = choices.find(choice => choice.value === requested);
  if (requestedChoice) requestedChoice.checked = true;

  function showSelection() {
    const selected = choices.find(choice => choice.checked);
    const service = config.services.find(item => item.id === selected?.value);
    if (!service?.route) return;
    action.href = service.route;
    action.textContent = service.action;
    emailButton.href = service.emailUrl;
    if (summary) {
      summary.textContent = service.name + ' · £' + service.price + ' · ' + service.minutes + ' minutes';
      summary.hidden = false;
    }
    fieldset.hidden = controls.hidden = false;
    fallback.hidden = true;
  }
  choices.forEach(choice => choice.addEventListener('change', showSelection));
  showSelection();
});

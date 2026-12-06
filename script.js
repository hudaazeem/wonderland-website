// Accessible sponsorship disclosure.
const toggle = document.getElementById('support-toggle');
const panel = document.getElementById('support-details');
if (toggle && panel) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    panel.hidden = expanded;
    toggle.textContent = expanded ? 'Ways to support' : 'Close details';
  });
}

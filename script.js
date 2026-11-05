const supportToggle = document.getElementById('support-toggle');
const supportPanel = document.getElementById('support-panel');

if (supportToggle && supportPanel) {
  supportToggle.addEventListener('click', () => {
    const expanded = supportToggle.getAttribute('aria-expanded') === 'true';
    supportToggle.setAttribute('aria-expanded', String(!expanded));
    supportPanel.hidden = expanded;
  });
}

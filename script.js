document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.getElementById('mainMenu');
  const toggle = document.querySelector('.navbar-toggler');
  if (menu && toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('show');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    menu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992 && menu.classList.contains('show')) {
          menu.classList.remove('show');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  const form = document.getElementById('contact-form');
  const result = document.getElementById('messageResult');
  const preview = document.getElementById('messagePreview');
  const copyButton = document.getElementById('copyMessage');
  const copyStatus = document.getElementById('copyStatus');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const message = document.getElementById('message')?.value.trim();
    if (!message || !preview || !result) return;
    preview.textContent = message;
    result.hidden = false;
    if (copyStatus) copyStatus.textContent = '';
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    copyButton?.focus({ preventScroll: true });
  });

  copyButton?.addEventListener('click', async () => {
    const message = preview?.textContent || '';
    if (!message) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
      } else {
        const helper = document.createElement('textarea');
        helper.value = message;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.append(helper);
        helper.select();
        const copied = document.execCommand('copy');
        helper.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      if (copyStatus) copyStatus.textContent = 'Copied. Paste it into your preferred message app.';
    } catch {
      if (copyStatus) copyStatus.textContent = 'Select and copy the message above.';
    }
  });
});

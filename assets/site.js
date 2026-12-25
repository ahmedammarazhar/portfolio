// The site works without this file. It adds the phone menu, the highlighted
// menu item and the larger view of photos.
{
  const btn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
  });

  // Highlight the section being read (home page only)
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(a => document.querySelector(a.hash)).filter(Boolean);
  const mark = () => {
    const line = innerHeight * 0.35;
    let now = sections.filter(s => s.getBoundingClientRect().top <= line).pop();
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) now = sections.at(-1);
    links.forEach(a => now && a.hash === '#' + now.id
      ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  if (sections.length) { addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark); mark(); }

  // Open photos larger on the same page
  const zooms = document.querySelectorAll('a.zoom');
  if (zooms.length && window.HTMLDialogElement) {
    const box = document.createElement('dialog');
    const img = document.createElement('img');
    const close = document.createElement('button');
    close.textContent = 'Close photo';
    close.addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.append(img, close);
    document.body.append(box);
    zooms.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      img.src = a.href; img.alt = a.querySelector('img').alt;
      box.setAttribute('aria-label', img.alt);
      box.showModal();
    }));
  }
}

const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

// Phone menu
const menu = document.getElementById('menu'), burger = document.getElementById('burger');
const setMenu = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => setMenu(false));
addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });

// Sections fade in once as they are reached
const seen = new IntersectionObserver((items) => items.forEach((i) => {
  if (i.isIntersecting) { i.target.classList.add('in'); seen.unobserve(i.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => seen.observe(el));

// Progress line and the current section in the menu
const links = [...menu.querySelectorAll('a')], sections = links.map((a) => document.querySelector(a.hash));
let waiting = false;
const update = () => {
  waiting = false;
  const max = root.scrollHeight - innerHeight;
  root.style.setProperty('--read', max > 0 ? scrollY / max : 0);
  const atEnd = max > 0 && scrollY >= max - 4;
  const now = atEnd ? sections.length - 1 : sections.findLastIndex((s) => s.getBoundingClientRect().top < innerHeight * 0.35);
  links.forEach((a, i) => (i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
};
addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } }, { passive: true });
addEventListener('resize', update);
update();

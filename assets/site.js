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

// Share the resume: the device's share menu, or copy the link where there is none
const share = document.getElementById('share'), shared = document.getElementById('shared');
const say = (text) => { shared.textContent = text; setTimeout(() => { shared.textContent = ''; }, 3500); };
share.addEventListener('click', async () => {
  const url = share.dataset.url;
  if (navigator.share) {
    try { await navigator.share({ title: 'Krishan Kumar – Resume', url }); return; } catch (err) { if (err.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); say('Resume link copied'); } catch { location.href = url; }
});

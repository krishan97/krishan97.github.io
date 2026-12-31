// Writes index.html from data.mjs. No packages needed: node build.mjs
import fs from 'node:fs';
import { me, jobs, skills, education, projects } from './data.mjs';
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stamp = Math.round(fs.statSync('assets/style.css').mtimeMs + fs.statSync('assets/site.js').mtimeMs).toString(36);
const nav = [['About', 'about'], ['Projects', 'projects'], ['Experience', 'experience'], ['Skills', 'skills'], ['Contact', 'contact']];
const ext = (url, text, cls = '') => `<a href="${e(url)}"${cls && ` class="${cls}"`} target="_blank" rel="noopener">${text}</a>`;
const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${e(t)}</li>`).join('')}</ul>`;
const card = (p) => `<article class="card reveal${p.featured ? ' big' : ''}">
<p class="meta">${e(p.kind)}</p><h3>${p.url ? ext(p.url, `${e(p.name)} <span aria-hidden="true">↗</span>`) : e(p.name)}</h3><p class="role">${e(p.role)}</p>
${p.text.map((t) => `<p>${e(t)}</p>`).join('')}${tags(p.tags)}</article>`;
const person = { '@context': 'https://schema.org', '@type': 'Person', name: me.name, jobTitle: me.role, url: me.url, sameAs: [me.github, me.linkedin, me.stackoverflow] };
const title = `${me.name} – ${me.role}`;
const contact = [['Email', `mailto:${me.email}`, me.email], ['Mobile', `tel:${me.mobile.replace(/ /g, '')}`, me.mobile], ['LinkedIn', me.linkedin, 'krishan97'], ['GitHub', me.github, 'krishan97'], ['Stack Overflow', me.stackoverflow, 'krishan-kumar']];

// The picture beside the name: AI apps on the left, the MCP server in the middle, its tools on the right, and an example below
const rows = [70, 210, 350];
const box = (x, y, text) => `<g class="node"><rect x="${x}" y="${y - 34}" width="172" height="68" rx="14"/><text x="${x + 86}" y="${y + 7}">${e(text)}</text></g>`;
const wires = rows.flatMap((y, i) => [[`M174 ${y}C224 ${y} 192 210 236 210`, i * 0.9], [`M364 210C408 210 376 ${y} 426 ${y}`, i * 0.9 + 1.1]]);
const stack = `<div class="stack"><svg viewBox="0 0 600 420" role="img" aria-label="An MCP server connects AI apps such as Claude, ChatGPT and VS Code to business tools: customers, work orders and invoices.">
${wires.map(([d]) => `<path class="wire" d="${d}"/>`).join('')}
${wires.map(([d, wait], i) => `<circle class="pulse${i % 2 ? ' out' : ''}" r="5.5"><animateMotion dur="2.8s" begin="${wait.toFixed(1)}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1" path="${d}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="2.8s" begin="${wait.toFixed(1)}s" repeatCount="indefinite"/></circle>`).join('')}
${['Claude', 'ChatGPT', 'VS Code'].map((n, i) => box(2, rows[i], n)).join('')}
${['Customers', 'Work orders', 'Invoices'].map((n, i) => box(426, rows[i], n)).join('')}
<circle class="ring" cx="300" cy="210" r="64"/><circle class="core" cx="300" cy="210" r="64"/><text class="core-text" x="300" y="209">MCP</text><text class="core-sub" x="300" y="233">server</text>
</svg>
<ol class="talk" aria-label="Example">${[['You', 'Create a work order for Friday'], ['AI', '<code>create_work_order</code>'], ['You', 'Looks right. Confirm.'], ['Server', '<strong>Saved ✓</strong>']].map(([who, text]) => `<li><b>${who}</b><span>${text}</span></li>`).join('')}</ol></div>`;

fs.writeFileSync('index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(me.summary)}">
<link rel="canonical" href="${me.url}/">
<meta property="og:type" content="website"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(me.summary)}"><meta property="og:url" content="${me.url}/">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<script>document.documentElement.classList.add('js');try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=JetBrains+Mono&family=Newsreader:opsz,wght@6..72,400..600&display=swap">
<link rel="stylesheet" href="assets/style.css?v=${stamp}">
<script type="application/ld+json">${JSON.stringify(person)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="#top">${e(me.name)}</a>
<nav id="menu" aria-label="Main">${nav.map(([n, h]) => `<a href="#${h}">${n}</a>`).join('')}</nav>
<button id="theme" class="icon" type="button" aria-label="Switch between light and dark"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>
<button id="burger" class="icon" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
</div><div class="progress" aria-hidden="true"></div></header>
<main id="main">
<section class="hero" id="top"><div class="wrap">
<div class="intro"><h1>${e(me.name)}</h1>
<p class="job-title">${e(me.role)}</p>
<p class="lede">${e(me.tagline)}</p>
<p class="cta"><a class="button" href="${me.pdf}" download>Download resume</a><a class="ghost" href="#projects">See projects</a></p>
<p class="place">${e(me.city)}</p></div>
${stack}
</div></section>
<section id="about" class="wrap block about"><h2 class="reveal">About</h2><div class="reveal"><p class="large">${e(me.summary)}</p><p>${e(me.now)}</p></div></section>
<section id="projects" class="wrap block"><h2 class="reveal">Projects</h2><div class="cards">
${projects.map(card).join('\n')}
</div></section>
<section id="experience" class="wrap block"><h2 class="reveal">Experience</h2>
${jobs.map((j) => `<article class="job reveal${j.to === 'Present' ? ' now' : ''}"><p class="meta">${j.from} – <span>${j.to}</span></p><div><h3>${e(j.title)}</h3><p class="role">${e(j.company)}${j.place ? `, ${e(j.place)}` : ''}</p><ul>${j.points.map((p) => `<li>${e(p)}</li>`).join('')}</ul></div></article>`).join('\n')}
<h2 class="reveal edu">Education</h2>
${education.map((d) => `<article class="job reveal"><p class="meta">${d.year}</p><div><h3>${e(d.degree)}</h3><p class="role">${e(d.school)}</p></div></article>`).join('\n')}
</section>
<section id="skills" class="wrap block"><h2 class="reveal">Skills</h2><div class="skills">
${Object.entries(skills).map(([g, l]) => `<div class="reveal"><h3>${e(g)}</h3>${tags(l)}</div>`).join('\n')}
</div></section>
<section id="contact" class="contact"><div class="wrap reveal"><h2>Let’s talk</h2><p>Email is the best way to reach me.</p>
<ul>${contact.map(([n, h, t]) => `<li><a href="${e(h)}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><span>${n}</span>${e(t)}</a></li>`).join('')}</ul></div></section>
</main>
<footer class="wrap"><p>${e(me.name)}, ${e(me.city)}</p><a href="#top">Back to top ↑</a></footer>
<aside class="float" aria-label="Quick contact">
<a class="wa" href="https://wa.me/${me.whatsapp}?text=${encodeURIComponent('Hi Krishan, I saw your website.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M3.5 20.5l1.2-4.3a8.6 8.6 0 1 1 3.2 3.1z"/><path fill="currentColor" d="M9 7.6c.3 0 .5 0 .7.4l.7 1.7c.1.2 0 .4-.1.6l-.6.8c.7 1.3 1.7 2.2 3.1 2.8l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.6 0 1.200-1 2-2.100 2-3.300-.2-6.700-3.600-6.900-6.700 0-1 .8-2 1.700-2z"/></svg><span>WhatsApp</span></a>
<button id="share" type="button" data-url="${me.url}/${me.pdf}" aria-label="Share resume"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5" r="2.600"/><circle cx="6" cy="12" r="2.600"/><circle cx="18" cy="19" r="2.600"/><path d="M8.300 10.700l7.400-4.300M8.300 13.300l7.400 4.300"/></svg><span>Share resume</span></button>
<p id="shared" role="status"></p>
</aside>
<script src="assets/site.js?v=${stamp}"></script>
</body>
</html>
`);
console.log('Built index.html');

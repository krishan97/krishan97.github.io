// Writes index.html from data.mjs. No packages needed: node build.mjs
import fs from 'node:fs';
import { me, jobs, skills, education, projects } from './data.mjs';
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nav = [['About', 'about'], ['Projects', 'projects'], ['Experience', 'experience'], ['Skills', 'skills'], ['Contact', 'contact']];
const ext = (url, text, cls = '') => `<a href="${e(url)}"${cls && ` class="${cls}"`} target="_blank" rel="noopener">${text}</a>`;
const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${e(t)}</li>`).join('')}</ul>`;
const card = (p) => `<article class="card reveal${p.featured ? ' big' : ''}">
<p class="meta">${e(p.kind)}</p><h3>${p.url ? ext(p.url, `${e(p.name)} <span aria-hidden="true">↗</span>`) : e(p.name)}</h3><p class="role">${e(p.role)}</p>
${p.text.map((t) => `<p>${e(t)}</p>`).join('')}${tags(p.tags)}</article>`;
const person = { '@context': 'https://schema.org', '@type': 'Person', name: me.name, jobTitle: me.role, url: me.url, sameAs: [me.github, me.linkedin, me.stackoverflow] };
const title = `${me.name} – ${me.role}`;
const contact = [['Email', `mailto:${me.email}`, me.email], ['LinkedIn', me.linkedin, 'krishan97'], ['GitHub', me.github, 'krishan97'], ['Stack Overflow', me.stackoverflow, 'krishan-kumar']];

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
<link rel="stylesheet" href="assets/style.css">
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
<p class="lede">${e(me.role)}. I build Node.js backends, React and Angular apps, and connect them to AI.</p>
<p class="cta"><a class="button" href="${me.pdf}" download>Download resume</a><a class="ghost" href="#projects">See projects</a></p>
<p class="place">${e(me.city)}</p></div>
<div class="demo" role="img" aria-label="Example of how the Leecycle MCP server works: the AI prepares a change, the person confirms it, then it is saved.">
<p class="bar">Leecycle MCP server</p>
<p class="line you"><b>You</b><span>Create a work order for Friday</span></p>
<p class="line"><b>AI calls</b><code>create_work_order</code></p>
<p class="line"><b>Server</b><span>Change prepared. Nothing saved yet.</span></p>
<p class="line you"><b>You</b><span>Yes, confirm</span></p>
<p class="line done"><b>Server</b><span>Saved, and written to the log</span></p>
</div></div></section>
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
<script src="assets/site.js"></script>
</body>
</html>
`);
console.log('Built index.html');

import fs from 'node:fs';
import path from 'node:path';

const dir = process.cwd();
const output = path.join(dir, 'dist');
const getJson = p => JSON.parse(fs.readFileSync(path.join(dir, p), 'utf8'));
const h = s => String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');
const cleanColor = c => /^#[0-9a-fA-F]{3,8}$/.test(String(c || '')) ? String(c) : '#81C9FA';
const img = p => (String(p || '').startsWith('/uploads/') || /^https:\/\//.test(String(p || ''))) ? String(p) : '';
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const settings = getJson('content/site.json');
const projects = fs.readdirSync(path.join(dir, 'content/projects'))
  .filter(f => f.endsWith('.json'))
  .map(f => ({ ...getJson('content/projects/' + f), slug: slug(path.basename(f, '.json')) }))
  .filter(x => !x.draft)
  .sort((a, b) => Number(a.order || 999) - Number(b.order || 999));

function layout({ title, body, style = '' }) {
  const cursor = img(settings.cursor_image);
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="${cleanColor(settings.hero_background)}"><meta name="description" content="Portfólio experimental de direção de arte"><title>${h(title)}</title><link rel="stylesheet" href="/style.css"><style>${style}</style></head><body>${body}${cursor ? `<div class="cursor" aria-hidden="true"><img src="${h(cursor)}" alt=""></div>` : ''}<script src="/site.js" defer></script></body></html>`;
}

function nav({ sub = false } = {}) {
  return `<nav class="nav" aria-label="Menu"><a class="logo" href="/" aria-label="Voltar ao início">${h(settings.name || 'PORTFÓLIO').replace(' ', '<br>')}</a><div class="nav-right"><a class="nav-link" href="/${sub ? '#projetos' : '#projetos'}">PROJETOS ↗</a><a class="nav-link" href="/${sub ? '#sobre' : '#sobre'}">SOBRE ↗</a></div></nav>`;
}

function projectCard(p, i) {
  const color = cleanColor(p.accent);
  return `<a class="project-card" href="/projetos/${p.slug}/" aria-label="Ver projeto ${h(p.title)}"><div class="project-image" style="background:${color}">${img(p.cover) ? `<img src="${h(img(p.cover))}" alt="Capa do projeto ${h(p.title)}" loading="lazy">` : ''}</div><div class="card-info"><h3>${h(p.title)}</h3><span>${String(i + 1).padStart(2, '0')} / ${h(p.year)}</span></div><div class="card-sub">${h(p.category)} — VER PROJETO ↗</div></a>`;
}

function heroAnimals() {
  const animals = Array.isArray(settings.hero_animals) ? settings.hero_animals.filter(img) : [];
  return `<div class="hero-animals">${animals.map((src, i) => `<figure class="hero-animal hero-animal-${i + 1}"><img src="${h(src)}" alt=""></figure>`).join('')}</div>`;
}

const home = `${nav()}<main><section class="hero" style="--lime:${cleanColor(settings.hero_background)}"><div class="hero-copy"><p class="hero-kicker">PORTFÓLIO / ${h(settings.role)} / BRASIL</p><h1 class="hero-heading hero-name"><span>LUIZ</span><span>NEVES</span></h1><p class="hero-role">DIREÇÃO DE ARTE<br>VISUAL / DIGITAL / EDITORIAL</p></div>${heroAnimals()}<div class="hero-sticker">SCROLL<br>TO ENTER<br>↘</div><div class="hero-bottom"><div>${h(settings.name)}<br>${h(settings.role)}</div><div>${h(settings.intro)}<br>SELECIONADOS + EXPERIMENTOS ↓</div></div></section>
<section class="section" id="projetos"><div class="section-meta"><span>(01) TRABALHOS SELECIONADOS</span><span>${String(projects.length).padStart(2, '0')} PROJETO${projects.length === 1 ? '' : 'S'}</span></div><h2 class="work-heading">PROJETOS<span style="color:#3d7aac">.</span></h2>${projects.length ? `<div class="work-grid">${projects.map(projectCard).join('')}</div>` : `<p class="empty-note">Os projetos publicados aparecerão aqui automaticamente quando você os criar pelo painel.</p>`}</section>
<section class="about" id="sobre"><div class="section-meta"><span>(02) SOBRE</span><span>LUIZ / NEVES</span></div><h2 class="about-statement">IMAGEM,<br>RITMO,<br>PRESENÇA<span style="color:var(--lime)">.</span></h2><div class="about-text"><p>${h(settings.about)}</p>${settings.email ? `<a class="contact-link" href="mailto:${h(settings.email)}">VAMOS CONVERSAR ↗</a>` : '<span class="contact-link">CONTATO EM BREVE ↗</span>'}</div><footer class="footer"><span>© ${new Date().getFullYear()} ${h(settings.name)}</span>${settings.instagram ? `<a href="${h(settings.instagram)}" target="_blank" rel="noopener">INSTAGRAM ↗</a>` : '<span>PORTFÓLIO EXPERIMENTAL</span>'}</footer></section></main>`;

function renderBlock(b) {
  switch (b._block) {
    case 'image':
      return img(b.image) ? `<figure class="block block-image"><img src="${h(img(b.image))}" alt="Imagem do projeto" loading="lazy">${b.caption ? `<figcaption>${h(b.caption)}</figcaption>` : ''}</figure>` : '';
    case 'text':
      return `<section class="block block-text"><h2>${h(b.heading)}</h2><p>${h(b.body)}</p></section>`;
    case 'statement':
      return `<section class="block block-statement"><p>${h(b.text)}</p></section>`;
    case 'gallery':
      return `<section class="block block-gallery">${(b.images || []).filter(img).map(i => `<img src="${h(img(i))}" alt="Imagem da galeria" loading="lazy">`).join('')}</section>`;
    default:
      return '';
  }
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.cpSync(path.join(dir, 'public'), output, { recursive: true });
fs.copyFileSync(path.join(dir, 'assets/style.css'), path.join(output, 'style.css'));
fs.copyFileSync(path.join(dir, 'assets/site.js'), path.join(output, 'site.js'));
fs.writeFileSync(path.join(output, 'index.html'), layout({ title: `${settings.name} — ${settings.role}`, body: home }));

projects.forEach((p, i) => {
  const follow = projects[(i + 1) % projects.length];
  const body = `${nav({ sub: true })}<main class="project-page"><header class="project-top" style="--accent:${cleanColor(p.accent)}"><a class="project-back" href="/#projetos">← VOLTAR AOS PROJETOS</a><h1 class="project-title">${h(p.title)}</h1><div class="project-meta"><span>${h(p.category)}</span><span>${h(p.year)}</span><span>${String(i + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}</span></div></header><section class="project-intro"><div class="eyebrow">SOBRE O PROJETO ↙</div><p>${h(p.summary)}</p></section>${img(p.cover) ? `<figure class="project-cover" style="--accent:${cleanColor(p.accent)}"><img src="${h(img(p.cover))}" alt="Capa do projeto ${h(p.title)}"></figure>` : ''}${(Array.isArray(p.blocks) ? p.blocks : []).map(renderBlock).join('')}<section class="next-project"><p>PRÓXIMO PROJETO</p><a href="${projects.length > 1 ? `/projetos/${follow.slug}/` : '/#projetos'}"><span>${projects.length > 1 ? h(follow.title) : 'MAIS PROJETOS'}</span><span>↗</span></a></section></main>`;
  const folder = path.join(output, 'projetos', p.slug);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'index.html'), layout({ title: `${p.title} — ${settings.name}`, body }));
});

console.log(`Site gerado: ${projects.length} projeto(s) publicado(s) em dist/`);

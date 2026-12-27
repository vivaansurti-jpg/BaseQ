// Mark cards in projects.html with data-featured, and pin a thought with featured: true in its own file in _thoughts (PINS at most),
// then run node sync-featured.mjs. The published site needs no build tools.
// thoughts.html holds every thought, filled in by build-thoughts.mjs, so run that first. all-research.html holds every paper, and the newest few are copied to research.html.
const LATEST = 5, PINS = 3;
import { readFileSync, writeFileSync } from 'node:fs';
const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const desktopCaptions = new Map([
  ['buckshot.html', 'An unofficial macOS installer and launcher.'],
  ['losers-bar.html', 'A card game set in a smoky bar.'],
]);
const projects = read('projects.html');
const closed = projects.includes('<template id="closed-projects">');
const cards = [...projects.matchAll(/<li data-featured>([\s\S]*?)<\/li>/g)]
  .map(([, card]) => {
    const caption = desktopCaptions.get(card.match(/href="([^"]+)"/)?.[1]);
    if (caption) {
      card = card.replace(/<p>(.*?)<\/p>/, `<p><span class="full-caption">$1</span><span class="short-caption">${caption}</span></p>`);
    }
    // The homepage cards sit below the hero and biography.
    card = card.replace(/<img (?![^>]*loading=)/g, '<img loading="lazy" ');
    return '<li>' + card.replace(/<(\/?)h2\b/g, '<$1h3') + '</li>';
  });
const featuredProjects = closed
  ? [projects.match(/<p class="project-notice">.*?<\/p>/)?.[0]].filter(Boolean)
  : ['  <ol class="jobs">', ...cards, '  </ol>'];
const entries = name => [...read((name === 'research' ? 'all-' : '') + name + '.html').replace(/<!--[\s\S]*?-->/g, '').matchAll(/<article id="([a-z0-9-]+)"([^>]*)>[\s\S]*?<\/article>/g)]
  .map(([html, id, marks], i) => ({ html, id, marks, page: (name === 'thoughts' || i < LATEST ? '' : 'all-') + name + '.html', title: html.match(/<h[23]>(.*?)<\/h[23]>/)[1], date: html.match(/<time .*?<\/time>/)[0] }));
for (const [name, one, many] of [['research', 'paper', 'papers']]) {
  const all = read('all-' + name + '.html'), n = entries(name).length;          // the line under the title: "3 papers, newest first."
  const counted = all.replace(/(<p class="count">)[^<]*/, '$1' + (n ? n + ' ' + (n === 1 ? one : many) + (n > 1 ? ', newest first.' : ' so far.') : 'Nothing here yet.'));
  if (counted !== all) writeFileSync(new URL('all-' + name + '.html', import.meta.url), counted);
  const page = read(name + '.html'), start = page.indexOf('<!-- latest ' + name), from = page.indexOf('-->', start) + 4, to = page.indexOf('    <!-- end latest ' + name + ' -->');
  if (start < 0 || to < from) throw Error('Check latest ' + name + ' markup');
  const rows = entries(name).slice(0, LATEST).map(e => '    ' + e.html.replace(/<img class="stamp"[^>]*>/, '').replace(/<(\/?)h3\b/g, '<$1h2') + '\n').join('');
  writeFileSync(new URL(name + '.html', import.meta.url), page.slice(0, from) + rows + page.slice(to));
}
// Pinned thoughts go on the homepage, or the newest ones when none is pinned.
const thoughts = entries('thoughts'), pinned = thoughts.filter(e => e.marks.includes('data-featured'));
if (pinned.length > PINS) console.warn('::warning::' + pinned.length + ' thoughts are pinned, so only the newest ' + PINS + ' are on the homepage. Left out: ' + pinned.slice(PINS).map(e => e.title).join(', '));
const notes = (pinned.length ? pinned : thoughts).slice(0, PINS).map(e => `<li>
  <i class="rule" data-perch=".73" aria-hidden="true"></i>
  <a href="thought-${e.id}.html"><span>${e.title}</span>${e.date}<b aria-hidden="true">↗</b></a>
</li>`);
if (!notes.length) notes.push('<li>My thoughts will appear here as I write them.</li>');
// The first three published papers appear in the homepage preview.
const papers = entries('research').slice(0, 3).map(e => `<li><i class="rule" data-perch=".73" aria-hidden="true"></i>
  <a href="${e.page}#${e.id}"><span>${e.title}</span>${e.date}<b aria-hidden="true">↗</b></a></li>`);
if (!papers.length) papers.push('<li>My research papers will appear here as I publish them.</li>');
let html = read('index.html');
for (const [name, items] of Object.entries({ projects: featuredProjects, research: papers, thoughts: notes })) {
  const start = '<!-- featured ' + name + ' -->';
  const end = '<!-- end ' + name + ' -->';
  const from = html.indexOf(start), to = html.indexOf(end);
  if (!items.length || from < 0 || to < from) throw Error('Check featured ' + name + ' markup');
  html = html.slice(0, from) + [start, ...items, ''].join('\n') + html.slice(to);
}
writeFileSync(new URL('index.html', import.meta.url), html);

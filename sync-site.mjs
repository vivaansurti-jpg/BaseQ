// Run node sync-site.mjs after editing the shared chrome or robot in index.html.
// Retain inline JS and SVG so static previews work without a server.
import { publishMetadata } from './seo.mjs';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = name => new URL(name + '.html', import.meta.url);
const read = name => readFileSync(file(name), 'utf8');
const home = read('index');
function between(source, from, to) {
  const start = source.indexOf(from), end = source.indexOf(to, start);
  if (start < 0 || end < 0) throw new Error('Missing ' + from + ' or ' + to);
  return source.slice(start, end);
}
const season = between(home, '<script>', '</head>');
const header = between(home, '<header>', '<main>');
const footer = home.slice(home.indexOf('<footer class="end">')).replace(
  '<a href="changelog.html">', '<a href="index.html">Home</a><a href="changelog.html">');
const mark = between(read('projects'), '<svg class="mark"', '</h1>');
const thoughts = readdirSync(new URL('.', import.meta.url)).filter(f => /^thought-.+\.html$/.test(f)).map(f => f.slice(0, -5));      // one page per thought
const pages = ['projects', 'research', 'all-research', 'thoughts', 'buckshot', 'losers-bar', 'robot', 'amora', 'alstroemeria', 'baseq-experimental', 'chapters-and-co', 'erodium', 'jobscroll', 'mochila', 'obby', 'personalos', 'prototype-1', 'psych', 'vector', 'changelog', ...thoughts];
const closed = read('projects').includes('<template id="closed-projects">');
const closedPages = [];
for (const name of pages) {
  const page = read(name);
  const head = between(page, '<!','</head>').split('<script>')[0];
  const main = between(page, '<main ', '</main>') + '</main>';
  const topic = thoughts.includes(name) ? 'thoughts' : name.replace('all-', ''), section = ['research', 'thoughts', 'changelog'].includes(topic) ? topic : 'projects';
  if (closed && section === 'projects' && name !== 'projects') closedPages.push(name);
  const active = name === section ? 'href="#top" aria-current="page"' : 'href="' + section + '.html" aria-current="location"';
  const menu = header.replace('href="#top" aria-current="page"', 'href="index.html"')
    .replace('href="#top"', 'href="index.html"')
    .replace('href="#contact"', 'href="index.html#contact"')
    .replace('href="#about"', 'href="index.html#about"')
    .replace('href="' + section + '.html"', active);
  const layer = name === 'projects' ? '' : '<div class="robot-layer">' + mark + '</div>\n';
  const body = '</head>\n<body id="top">\n<div class="page">\n';
  const end = name === 'changelog' ? footer.replace('<a href="changelog.html">Changelog</a>', '') : footer;
  writeFileSync(file(name), head + season + body + menu + layer + main + '\n' + end);
}
publishMetadata(pages, closedPages);

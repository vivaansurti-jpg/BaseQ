// Turns every post in _thoughts into its own page, thought-its-name.html, and lists them on thoughts.html, newest first.
// Posts are written in Pages CMS (.pages.yml) or by hand. GitHub runs this after every save: .github/workflows/thoughts.yml.
// To run it here: node build-thoughts.mjs, then node sync-featured.mjs, then node sync-site.mjs.
// Never edit a thought-….html page: it is written again from its post each time, and deleted when its post is hidden or gone.
import { existsSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { Marked } from './_lib/marked.mjs';
import { load } from './_lib/js-yaml.mjs';

const at = name => new URL(name, import.meta.url);
const read = name => readFileSync(at(name), 'utf8');
const escape = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const PERCHES = ['.72', '.4', '.6'];      // where Milo sits on each picture in turn

// Straight quotes become curly ones, as on the rest of the site. Code is left alone.
function curl(html) {
  let before = ' ', code = 0;
  return html.split(/(<[^>]+>)/).map((part, i) => {
    if (i % 2) {
      if (/^<(code|pre)\b/.test(part)) code++; else if (/^<\/(code|pre)>/.test(part)) code--;
      else if (/^<\/?(p|h\d|li|br|td|th|blockquote)\b/.test(part)) before = ' ';
      return part;
    }
    if (code) { before = 'x'; return part; }
    return part.replace(/&quot;|&#39;|&[a-z#0-9]+;|[\s\S]/g, bit => {
      const opens = /[\s([{—–“‘]/.test(before);
      const out = bit === '&quot;' || bit === '"' ? (opens ? '“' : '”') : bit === '&#39;' || bit === "'" ? (opens ? '‘' : '’') : bit;
      before = out.at(-1); return out;
    });
  }).join('');
}

// A picture's size, read from the file, so the words don't jump while it loads.
function sizeOf(data) {
  if (data.toString('latin1', 1, 4) === 'PNG') return [data.readUInt32BE(16), data.readUInt32BE(20)];
  if (data.toString('latin1', 0, 3) === 'GIF') return [data.readUInt16LE(6), data.readUInt16LE(8)];
  if (data.toString('latin1', 8, 12) === 'WEBP') {
    const kind = data.toString('latin1', 12, 16);
    if (kind === 'VP8X') return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
    if (kind === 'VP8L') { const bits = data.readUInt32LE(21); return [(bits & 0x3fff) + 1, (bits >> 14 & 0x3fff) + 1]; }
    return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
  }
  if (data[0] === 0xff && data[1] === 0xd8) {
    let turned = false;                        // photos from a phone are often stored on their side
    for (let i = 2; i + 9 < data.length;) {
      if (data[i] !== 0xff) { i++; continue; }
      const mark = data[i + 1];
      if (mark === 0xff || mark === 1 || (mark >= 0xd0 && mark <= 0xd8)) { i += mark === 0xff ? 1 : 2; continue; }
      if (mark === 0xe1 && data.toString('latin1', i + 4, i + 8) === 'Exif') {
        const start = i + 10, little = data.toString('latin1', start, start + 2) === 'II';
        const two = o => little ? data.readUInt16LE(o) : data.readUInt16BE(o), four = o => little ? data.readUInt32LE(o) : data.readUInt32BE(o);
        const list = start + four(start + 4);
        for (let n = 0; n < two(list); n++) if (two(list + 2 + n * 12) === 0x112) turned = two(list + 10 + n * 12) > 4;
      }
      if (mark >= 0xc0 && mark <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(mark)) {
        const size = [data.readUInt16BE(i + 7), data.readUInt16BE(i + 5)];
        return turned ? size.reverse() : size;
      }
      i += 2 + data.readUInt16BE(i + 2);
    }
  }
}

const marked = new Marked({
  extensions: [{      // the editor saves underlined words as ++words++
    name: 'underline', level: 'inline', start: text => text.indexOf('++'),
    tokenizer(text) {
      const found = /^\+\+(?=\S)([\s\S]*?\S)\+\+/.exec(text);
      if (found) return { type: 'underline', raw: found[0], tokens: this.lexer.inlineTokens(found[1]) };
    },
    renderer(token) { return '<u>' + this.parser.parseInline(token.tokens) + '</u>'; },
  }],
});

function page(post) {
  let pictures = 0, section = [];
  const blocks = [];
  const close = () => { if (section.length) blocks.push('      <section>\n' + section.map(html => '        ' + html + '\n').join('') + '      </section>\n'); section = []; };
  const picture = (image, link) => {
    let src = image.href, size, shape = '';
    if (!/^([a-z]+:)?\/\//i.test(src)) {
      src = src.replace(/^\.?\/+/, '');         // the site lives in a folder on GitHub, so its own addresses never start with a slash
      const file = at(decodeURI(src));
      if (!existsSync(file)) return console.warn('::warning::' + post.file + ': there is no picture at ' + src + ', so it was left out');
      size = sizeOf(readFileSync(file));
      if (size && (size[1] > size[0] || size[0] < 480)) shape = ' class="small"';
    }
    close();
    const img = `<img src="${escape(src)}"${size ? ` width="${size[0]}" height="${size[1]}"` : ''} alt="${escape(image.text)}"${pictures ? ' loading="lazy"' : ''}>`;
    blocks.push(`      <figure${shape} data-perch="${PERCHES[pictures++ % 3]}">\n        ${link ? `<a href="${escape(link)}">${img}</a>` : img}\n      </figure>\n`);
  };
  const words = token => { const html = marked.parser([token]).trim(); if (html) section.push(curl(html)); };

  for (const token of marked.lexer(post.body)) {
    if (token.type === 'space' || (token.type === 'paragraph' && /^(&nbsp;|\s)*$/.test(token.text))) continue;      // the editor saves an empty line as &nbsp;
    if (token.type === 'heading') { token.depth = Math.min(Math.max(token.depth, 2), 3); if (token.depth === 2) close(); }      // the title is the only h1
    if (token.type !== 'paragraph') { words(token); continue; }
    let run = [];                               // a picture inside a paragraph steps out of it, and the words around it carry on
    const flush = () => { if (run.some(t => t.raw.trim())) words({ ...token, tokens: run }); run = []; };
    for (const part of token.tokens) {
      const image = part.type === 'image' ? part : part.type === 'link' && part.tokens.length === 1 && part.tokens[0].type === 'image' ? part.tokens[0] : null;
      if (image) { flush(); picture(image, part === image ? '' : part.href); } else run.push(part);
    }
    flush();
  }
  if (post.signed) section.push('<p class="signed">' + SIGNATURE + '</p>');
  if (post.note) section.push('<p class="legal">' + curl(escape(post.note)) + '</p>');
  close();

  return `<!doctype html>
<html lang="en" data-season="normal">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="favicon.ico" sizes="32x32">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
  <title>${post.title} – BaseQ Labs</title>
  <meta name="description" content="${post.description}">
${STYLES}
<script></script>
</head>
<main class="wrap">
    <article>
      <h1>${post.title}</h1>
      <p class="subtitle">${post.description}</p>
      <p class="meta">${post.time}</p>
      <i class="rule" data-perch=".73" aria-hidden="true"></i>
${blocks.join('')}    </article>
    <i class="rule" data-perch=".73" aria-hidden="true"></i>
    <div class="page-links"><a class="try" href="thoughts.html"><span aria-hidden="true">←</span> Thoughts</a></div>
  </main>
`;
}

// The same stylesheets, at the same versions, as the project pages.
const STYLES = read('obby.html').match(/^ *<link rel="stylesheet" href="(site|project)\.css.*$/gm).join('\n');

// The signature from the footer, for posts with signed turned on.
const SIGNATURE = read('index.html').match(/<svg class="sig"[\s\S]*?<\/svg>/)[0];

const posts = readdirSync(at('_thoughts/')).filter(file => file.endsWith('.md')).map(file => {
  const parts = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(read('_thoughts/' + file));
  if (!parts) throw Error('_thoughts/' + file + ' needs its title and date between two --- lines');
  const data = load(parts[1]) || {}, date = /^(\d{4})-(\d\d)/.exec(data.date);
  if (!data.title || !date || !MONTHS[date[2] - 1]) throw Error('_thoughts/' + file + ' needs a title and a date like 2026-12-25');
  const id = file.slice(0, -3).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return { file, id, body: parts[2], date: String(data.date), hidden: data.hidden === true, featured: data.featured === true, signed: data.signed === true, note: data.note,
    title: curl(escape(data.title)), description: curl(escape(data.description || '')),
    time: `<time datetime="${date[1]}-${date[2]}">${MONTHS[date[2] - 1]} ${date[1]}</time>` };
}).filter(post => !post.hidden).sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
const twin = posts.find((post, i) => posts.some((other, j) => j < i && other.id === post.id));
if (twin) throw Error('Two posts would share the page thought-' + twin.id + '.html');

const pages = new Map(posts.map(post => ['thought-' + post.id + '.html', page(post)]));
const list = read('thoughts.html'), START = '<!-- posts -->\n', from = list.indexOf(START) + START.length, to = list.indexOf('    <!-- end posts -->');
if (from < START.length || to < from) throw Error('Check the posts markers in thoughts.html');
const rows = posts.map(post => `    <article id="${post.id}"${post.featured ? ' data-featured' : ''}>
      <i class="rule" data-perch=".73" aria-hidden="true"></i>
      <a class="row" href="thought-${post.id}.html"><h2>${post.title}</h2><p>${post.description}</p>${post.time}<b aria-hidden="true">↗</b></a>
    </article>
`).join('');

// Everything has been read without a problem, so now it can be written.
for (const old of readdirSync(at('.'))) if (/^thought-.+\.html$/.test(old) && !pages.has(old)) unlinkSync(at(old));
for (const [name, html] of pages) writeFileSync(at(name), html);
writeFileSync(at('thoughts.html'), list.slice(0, from) + rows + list.slice(to));

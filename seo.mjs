// Runs last, after sync-site has copied the shared header and footer.
import { readFileSync, writeFileSync } from 'node:fs';

const origin = 'https://baseqlabs.com/';
const image = origin + 'assets/social-preview.png';
const alt = 'The BQ monogram and BaseQ Labs wordmark above Projects, Research and Thoughts';
const file = path => new URL(path, import.meta.url);
const decode = text => text.replace(/&(amp|lt|gt|quot|#39);/g,
  (_, entity) => ({amp:'&', lt:'<', gt:'>', quot:'"', '#39':"'"})[entity]);

function update(path, closed) {
  const html = readFileSync(file(path), 'utf8');
  const head = html.split('</head>')[0].replace(/ *<!-- seo -->[\s\S]*?<!-- end seo -->\n/, '');
  const title = head.match(/<title>(.*?)<\/title>/)?.[1];
  const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if (!title || !description || /noindex/i.test(head)) throw Error('Check metadata in ' + path);

  const url = origin + path.replace(/(^|\/)index\.html$/, '$1');
  const article = path.startsWith('thought-');
  const site = { '@type':'WebSite', name:'BaseQ Labs', url:origin };
  const schema = path === 'index.html' ? site : {
    '@type': article ? 'BlogPosting' : 'WebPage', url, name:decode(title),
    description:decode(description), isPartOf:site,
  };
  if (article) Object.assign(schema, {
    headline:decode(html.match(/<h1>(.*?)<\/h1>/)[1]),
    datePublished:html.match(/<time datetime="([^"]+)"/)[1],
    author:{ '@type':'Person', name:'Vivaan Surti' }, image,
  });
  const json = JSON.stringify({'@context':'https://schema.org', ...schema}).replaceAll('<', '\\u003c');
  const metadata = [
    '<!-- seo -->',
    '<link rel="canonical" href="' + url + '">',
    ...(closed ? ['<meta name="robots" content="noindex">', '<meta http-equiv="refresh" content="0; url=projects.html">']
      : ['<meta name="robots" content="index,follow,max-image-preview:large">']),
    '<meta name="theme-color" content="' + (path === 'film/index.html' ? '#000000' : '#ede9e5') + '">',
    '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">',
    ...[16,32,96].map(n => `<link rel="icon" type="image/png" sizes="${n}x${n}" href="/favicon-${n}.png">`),
    '<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg">',
    '<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">',
    ...Object.entries({
      title, description, url, type:article ? 'article' : 'website',
      site_name:'BaseQ Labs', image, 'image:width':1200, 'image:height':630, 'image:alt':alt,
    }).map(([key,value]) => `<meta property="og:${key}" content="${String(value).replaceAll('"', '&quot;')}">`),
    ...Object.entries({
      card:'summary_large_image', title, description, image, 'image:alt':alt,
    }).map(([key,value]) => `<meta name="twitter:${key}" content="${String(value).replaceAll('"', '&quot;')}">`),
    '<script type="application/ld+json">' + json + '</script>',
    '<!-- end seo -->',
  ].join('\n');
  const next = head.replace(/<meta name="description"[^>]*>/, tag => tag + '\n' + metadata);
  writeFileSync(file(path), next + html.slice(html.indexOf('</head>')));
  return url;
}

export function publishMetadata(pages, closedPages = []) {
  const closed = new Set(closedPages.map(name => name + '.html'));
  const urls = ['index.html', ...pages.map(name => name + '.html').sort(), 'film/index.html']
    .map(path => {
      const url = update(path, closed.has(path));
      return closed.has(path) ? null : url;
    }).filter(Boolean);
  writeFileSync(file('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n')}
</urlset>
`);
  writeFileSync(file('robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + 'sitemap.xml\n');
}

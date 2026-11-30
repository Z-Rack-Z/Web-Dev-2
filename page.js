// In a browser, wrap the route's content in a page that loads the shared CSS.
// For curl's default Accept: */*, keep the original response.
function wantsPage(req, res) {
  res.vary('Accept');
  return req.accepts(['text/plain', 'text/html']) === 'text/html';
}

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const navigation = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/week/1', 'Week 1'],
  ['/time', 'Time'],
  ['/signup', 'Sign up'],
];

function page(path, title, content) {
  const links = navigation.map(([href, label]) => {
    const current = path === href ? ' aria-current="page"' : '';
    return `<a href="${href}"${current}>${label}</a>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeText(title)} | Web Development II</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <nav class="site-nav" aria-label="Main navigation">${links}</nav>
  <main class="page">
    <h1>${escapeText(title)}</h1>
    ${content}
  </main>
</body>
</html>`;
}

function sendMessage(req, res, title, message, type = 'text') {
  if (!wantsPage(req, res)) return res.type(type).send(message);
  const content = title === message ? '' : `<p>${escapeText(message)}</p>`;
  return res.type('html').send(page(req.path, title, content));
}

module.exports = { page, wantsPage, sendMessage };

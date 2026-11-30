// This is the basic Node server from Part B.
const http = require('http');

const server = http.createServer((req, res) => {
  // Show each visit in the terminal.
  console.log('Request received:', req.method, req.url);
  // Use the address to pick a page.
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Home page');
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('About page');
  } else if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Contact page');
  } else {
    // No page matched this address.
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Page not found');
  }
});

// This example runs on port 3000.
server.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});

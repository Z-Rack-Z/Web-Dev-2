// npm start runs this file.
const express = require('express');
const morgan = require('morgan');
const { page, wantsPage, sendMessage } = require('./page');
const app = express();

// Save the visit time before the routes handle the request.
app.use((req, res, next) => {
  req.visitTime = Date.now();
  console.log('Request: ' + req.method + ' ' + req.url);
  next();
});
app.use(morgan('dev'));

// Read JSON for the API and form fields for signup.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// My assigned port is 3000 + 26.
const PORT = 3026;

// This is the home page.
app.get('/', (req, res) => {
  const welcome = 'Welcome to Web Development II.';
  sendMessage(req, res, welcome, welcome, 'html');
});

app.get('/about', (req, res) => {
  sendMessage(req, res, 'About', 'This server was built by Zachary Rackers for Web Development II, Week 1.');
});

app.get('/week/1', (req, res) => {
  sendMessage(req, res, 'Week 1', 'In Week 1 we used Node, npm, and Express to build and debug a server that handles GET and POST requests.', 'html');
});

// Refresh this page to see the new time.
app.get('/time', (req, res) => {
  sendMessage(req, res, 'Server time', new Date().toLocaleTimeString(), 'html');
});

// In /search?q=node, the search word is node.
app.get('/search', (req, res) => {
  sendMessage(req, res, 'Search', `You searched for: ${req.query.q}`);
});

// GET shows the signup form.
app.get('/signup', (req, res) => {
  const form = `<form method="POST" action="/signup">
  <label>Name: <input type="text" name="name"></label>
  <label>Email: <input type="email" name="email"></label>
  <button type="submit">Sign up</button>
</form>`;
  res.send(wantsPage(req, res) ? page(req.path, 'Sign up', form) : form);
});

// POST gets the filled-out form and sends back a thank-you.
app.post('/signup', (req, res) => {
  console.log(req.body);
  sendMessage(req, res, 'Sign up', `Thanks for signing up, ${req.body.name}!`);
});

// Try reading the JSON from the URL.
app.get('/parse', (req, res) => {
  try {
    const data = JSON.parse(req.query.data);
    sendMessage(req, res, 'Parse JSON', 'Parsed OK: ' + JSON.stringify(data));
  } catch (err) {
    // Bad JSON gets a 400 error.
    res.status(400);
    sendMessage(req, res, 'Parse JSON', 'Please enter valid JSON. ' + err.message);
  }
});

app.get('/visit', (req, res) => {
  res.json({ visitTime: req.visitTime });
});

app.get('/greet', (req, res) => {
  const name = req.query.name || 'stranger';
  res.json({ message: 'Hello, ' + name + '!' });
});

app.get('/users/:id', (req, res) => {
  res.json({ userId: req.params.id });
});

function requireToken(req, res, next) {
  if (req.headers['x-token'] === 'let-me-in') {
    next(); // The token matches, so the route can run.
  } else {
    res.status(403).json({ error: 'Forbidden' });
  }
}

app.get('/api/secret', requireToken, (req, res) => {
  res.json({ message: 'Welcome in' });
});

const booksRouter = require('./routes/books');
app.use('/api/books', booksRouter);

app.get('/boom', (req, res) => {
  throw new Error('Boom: demonstration failure');
});

// A request gets here when no route has answered it.
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Log the error here and give the client a short message.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start listening for visitors.
app.listen(PORT, (err) => {
  if (err) {
    console.error('Could not start server:', err.message);
    process.exitCode = 1;
    return;
  }
  console.log(`Server listening on http://localhost:${PORT}`);
});

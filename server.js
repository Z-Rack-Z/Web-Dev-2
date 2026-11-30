const express = require('express');
const path = require('node:path');
const { page, wantsPage, sendMessage } = require('./page');
const app = express();

const PORT = 3026;
app.use(express.static(path.join(__dirname, 'public')));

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

app.get('/time', (req, res) => {
  sendMessage(req, res, 'Server time', new Date().toLocaleTimeString(), 'html');
});

app.get('/search', (req, res) => {
  sendMessage(req, res, 'Search', `You searched for: ${req.query.q}`);
});

app.use(express.urlencoded({ extended: true }));

app.get('/signup', (req, res) => {
  const form = `<form method="POST" action="/signup">
  <label>Name: <input type="text" name="name"></label>
  <label>Email: <input type="email" name="email"></label>
  <button type="submit">Sign up</button>
</form>`;
  res.send(wantsPage(req, res) ? page(req.path, 'Sign up', form) : form);
});

app.post('/signup', (req, res) => {
  console.log(req.body);
  sendMessage(req, res, 'Sign up', `Thanks for signing up, ${req.body.name}!`);
});

app.get('/parse', (req, res) => {
  try {
    const data = JSON.parse(req.query.data);
    sendMessage(req, res, 'Parse JSON', 'Parsed OK: ' + JSON.stringify(data));
  } catch (err) {
    res.status(400);
    sendMessage(req, res, 'Parse JSON', 'Please enter valid JSON. ' + err.message);
  }
});

app.listen(PORT, (err) => {
  if (err) {
    console.error('Could not start server:', err.message);
    process.exitCode = 1;
    return;
  }
  console.log(`Server listening on http://localhost:${PORT}`);
});

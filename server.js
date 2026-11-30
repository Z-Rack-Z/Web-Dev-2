const express = require('express');
const app = express();

const PORT = 3026;

app.get('/', (req, res) => {
  res.send('Welcome to Web Development II.');
});

app.get('/about', (req, res) => {
  res.type('text').send('This server was built by Zachary Rackers for Web Development II, Week 1.');
});

app.get('/week/1', (req, res) => {
  res.send('In Week 1 we used Node, npm, and Express to build and debug a server that handles GET and POST requests.');
});

app.get('/time', (req, res) => {
  res.send(new Date().toLocaleTimeString());
});

app.get('/search', (req, res) => {
  res.type('text').send(`You searched for: ${req.query.q}`);
});

app.use(express.urlencoded({ extended: true }));

app.get('/signup', (req, res) => {
  res.send(`<form method="POST" action="/signup">
  <label>Name: <input type="text" name="name"></label>
  <label>Email: <input type="email" name="email"></label>
  <button type="submit">Sign up</button>
</form>`);
});

app.post('/signup', (req, res) => {
  console.log(req.body);
  res.type('text').send(`Thanks for signing up, ${req.body.name}!`);
});

app.get('/parse', (req, res) => {
  try {
    const data = JSON.parse(req.query.data);
    res.type('text').send('Parsed OK: ' + JSON.stringify(data));
  } catch (err) {
    res.status(400).type('text').send('Please enter valid JSON. ' + err.message);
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

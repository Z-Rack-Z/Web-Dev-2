const list = document.getElementById('book-list');
const titleInput = document.getElementById('new-title');
const authorInput = document.getElementById('new-author');
const addButton = document.getElementById('add-btn');
const statusLine = document.getElementById('book-status');
let books = [];

// Rebuild the list from the books in memory.
function render() {
  list.replaceChildren();
  for (const book of books) {
    const item = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = book.title;
    item.append(title, ' by ' + book.author);
    list.append(item);
  }
}

async function loadBooks() {
  try {
    const res = await fetch('/api/books');
    if (!res.ok) throw new Error('Could not load the books.');
    books = await res.json();
    render();
    addButton.disabled = false;
  } catch (err) {
    statusLine.textContent = err.message;
  }
}

addButton.addEventListener('click', async () => {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  if (!title || !author) return;

  addButton.disabled = true;
  statusLine.textContent = '';
  try {
    const res = await fetch('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title, author: author })
    });
    if (!res.ok) throw new Error('Could not add the book.');
    // The server sends back the new book with its ID.
    books.push(await res.json());
    render();
    titleInput.value = '';
    authorInput.value = '';
  } catch (err) {
    statusLine.textContent = err.message;
  } finally {
    addButton.disabled = false;
  }
});

loadBooks();

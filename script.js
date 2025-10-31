const myLib = [];

class Book {
  constructor(title, author, pages, isRead = false) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
  }

  toggleRead() {
    this.isRead = !this.isRead;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.unshift(book);
    this.renderBooks();
  }

  deleteBook(id) {
    const index = this.books.findIndex((b) => b.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      this.renderBooks();
    }
  }

  toggleRead(id) {
    const book = this.books.find((b) => b.id === id);
    if (book) {
      book.toggleRead();
      this.renderBooks();
    }
  }

  renderBooks() {
    const tableBody = document.getElementById("table-body");
    tableBody.innerHTML = "";

    this.books.forEach((book) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.pages}</td>
        <td>${book.isRead ? "Read" : "Not Read"}</td>
        <td>
          <button class="toggle-read">Toggle Read</button>
          <button class="delete-book">Delete</button>
        </td>
      `;

      row.querySelector(".toggle-read").addEventListener("click", () => {
        this.toggleRead(book.id);
      });

      row.querySelector(".delete-book").addEventListener("click", () => {
        confirmDelete(book.id);
      });

      tableBody.appendChild(row);
    });
  }
}

// Instantiate the library
const library = new Library();

// Populate our library
[
  new Book("The Lord of the Rings", "J.R.R. Tolkien", 1178),
  new Book("The Hobbit", "J.R.R. Tolkien", 295),
  new Book("The Silmarillion", "J.R.R. Tolkien", 352),
  new Book("Moby Dick", "Herman Melville", 635),
  new Book("The Great Gatsby", "F. Scott Fitzgerald", 218),
  new Book("The Odyssey", "Homer", 1216),
  new Book("The Iliad", "Homer", 1216),
  new Book("The Aeneid", "Virgil", 1216),
  new Book("The Divine Comedy", "Dante Alighieri", 1216),
  new Book("The Faust", "Goethe", 1216),
].forEach((book) => library.addBook(book));

// Modal functionality
function openModal(modal) {
  modal.showModal();
  document.body.classList.add("dialog-open");
}

function closeModal(modal) {
  modal.close();
  document.body.classList.remove("dialog-open");
}

const addBookModal = document.getElementById("addBookModal");
const deleteBookModal = document.getElementById("deleteBookModal");
const addBookButton = document.getElementById("add-book");

addBookModal.addEventListener("close", () => closeModal(addBookModal));
deleteBookModal.addEventListener("close", () => closeModal(deleteBookModal));

addBookButton.addEventListener("click", () => openModal(addBookModal));

addBookModal.querySelector("form").addEventListener("submit", (e) => {
  const submitValue = e.submitter.value;
  e.preventDefault();

  if (submitValue === "add") {
    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const pages = parseInt(document.getElementById("pages").value);
    const isRead = document.getElementById("read").checked;

    if (title && author && pages > 0) {
      const newBook = new Book(title, author, pages, isRead);
      library.addBook(newBook);
      closeModal(addBookModal);
      addBookModal.querySelector("form").reset();
    }
  } else {
    closeModal(addBookModal);
  }
});

let bookToDeleteId = null;

function confirmDelete(id) {
  bookToDeleteId = id;
  openModal(deleteBookModal);
}

deleteBookModal.querySelector("form").addEventListener("submit", (e) => {
  const submitValue = e.submitter.value;
  e.preventDefault();

  if (submitValue === "confirm" && bookToDeleteId) {
    library.deleteBook(bookToDeleteId);
    bookToDeleteId = null;
  }
  closeModal(deleteBookModal);
});

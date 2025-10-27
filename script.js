const myLib = [];

function Book(title, author, pages, isRead = false) {
  if (!new.target) {
    throw new Error("Instantiate Book with the `new` keyword");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};

function toggleRead(id) {
  const book = myLib.find((b) => b.id === id);
  if (book) {
    book.toggleRead();
    renderBooks();
  }
}

function deleteBook(id) {
  const index = myLib.findIndex((b) => b.id === id);
  if (index !== -1) {
    myLib.splice(index, 1);
    renderBooks();
  }
}

const theLOTR = new Book("The Lord of the Rings", "J.R.R. Tolkien", 1178);
const theHobbit = new Book("The Hobbit", "J.R.R. Tolkien", 295);
const theSilmarillion = new Book("The Silmarillion", "J.R.R. Tolkien", 352);
const mobyDick = new Book("Moby Dick", "Herman Melville", 635);
const theGreatGatsby = new Book("The Great Gatsby", "F. Scott Fitzgerald", 218);
const theOdyssey = new Book("The Odyssey", "Homer", 1216);
const theIliad = new Book("The Iliad", "Homer", 1216);
const theAeneid = new Book("The Aeneid", "Virgil", 1216);
const theDivineComedy = new Book("The Divine Comedy", "Dante Alighieri", 1216);
const theFaust = new Book("The Faust", "Goethe", 1216);

function addBookToLibrary(book) {
  myLib.unshift(book);
}

// Populate our library
addBookToLibrary(theLOTR);
addBookToLibrary(theHobbit);
addBookToLibrary(theSilmarillion);
addBookToLibrary(mobyDick);
addBookToLibrary(theGreatGatsby);
addBookToLibrary(theOdyssey);
addBookToLibrary(theIliad);
addBookToLibrary(theAeneid);
addBookToLibrary(theDivineComedy);
addBookToLibrary(theFaust);

// Select DOM Elements
const tableBody = document.getElementById("table-body");

function renderBooks() {
  tableBody.innerHTML = "";
  myLib.forEach((book) => {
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
      toggleRead(book.id);
    });
    row.querySelector(".delete-book").addEventListener("click", () => {
      confirmDelete(book.id);
    });
    tableBody.appendChild(row);
  });
}

renderBooks();

// Modal Functionality

function openModal(modal){
    modal.showModal()
    document.body.classList.add("dialog-open")
}

function closeModal(modal){
    modal.close()
    document.body.classList.remove("dialog-open")
}

const addBookModal = document.getElementById("addBookModal");
const deleteBookModal = document.getElementById("deleteBookModal");
const addBookButton = document.getElementById("add-book");
const deleteBookButton = document.getElementById("delete-book");

addBookModal.addEventListener("close", () => {
    closeModal(addBookModal)
})

deleteBookModal.addEventListener("close", () => {
    closeModal(deleteBookModal)
})

addBookButton.addEventListener("click", () => {
  openModal(addBookModal);
});

addBookModal.querySelector("form").addEventListener("submit", (e) => {
  const submitValue = e.submitter.value; // detects which button was clicked
  e.preventDefault(); // prevent default form submission

  if (submitValue === "add") {
    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const pages = parseInt(document.getElementById("pages").value);
    const isRead = document.getElementById("read").checked;

    if (title && author && pages > 0) {
      const newBook = new Book(title, author, pages);
      newBook.isRead = isRead;
      addBookToLibrary(newBook);
      renderBooks();
      closeModal(addBookModal);
      // Optional: reset form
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

// handle confirmation
deleteBookModal.querySelector("form").addEventListener("submit", (e) => {
  const submitValue = e.submitter.value;
  e.preventDefault();

  if (submitValue === "confirm" && bookToDeleteId) {
    deleteBook(bookToDeleteId);
    bookToDeleteId = null;
  }
  closeModal(deleteBookModal);
});
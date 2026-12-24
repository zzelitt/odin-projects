function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.id = crypto.randomUUID();
  this.read = read;
}

Book.prototype.toggleStatus = function () {
  this.read = !this.read;
}

function addBook(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

function displayBooks(){
  myLibrary.forEach((book, i) => {
    const div = document.createElement("div");
    div.classList.add("book-list");
    div.classList.add(`book${i}`);

    if (myLibrary[i].read) {
      const status_1 = document.createElement("div");
      status_1.classList.add("status-1");
      status_1.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7Z" />
        </svg>
        <span>READ</span>
        `;
      div.appendChild(status_1);
    }
    else {
      const status_0 = document.createElement("div");
      status_0.classList.add("status-0");
      status_0.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" />
        </svg>
        <span>NOT READ YET</span>
        `;
      div.appendChild(status_0);
    }

    const title = document.createElement("div");
    title.classList.add('book-title');
    title.innerHTML = `<b>Title:</b> ${book.title}`
    div.appendChild(title);

    const author = document.createElement("div");
    author.classList.add('book-author');
    author.innerHTML = `<b>Author:</b> ${book.author}`
    div.appendChild(author);

    const pages = document.createElement("div");
    pages.classList.add('book-pages');
    pages.innerHTML = `<b>Pages:</b> ${book.pages}`
    div.appendChild(pages);

    const actions = document.createElement("div");
    actions.classList.add('book-actions');

    const removeAction = document.createElement("div");
    removeAction.classList.add('book-remove');
    removeAction.dataset.index = i;
    removeAction.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <title>Remove book</title><path d="M13 19C13 20.1 13.3 21.12 13.81 22H6C4.89 22 4 21.11 4 20V4C4 2.9 4.89 2 6 2H7V9L9.5 7.5L12 9V2H18C19.1 2 20 2.89 20 4V13.09C19.67 13.04 19.34 13 19 13C15.69 13 13 15.69 13 19M22.54 16.88L21.12 15.47L19 17.59L16.88 15.47L15.47 16.88L17.59 19L15.47 21.12L16.88 22.54L19 20.41L21.12 22.54L22.54 21.12L20.41 19L22.54 16.88Z" />
      </svg>
      `;

    const bookStatus = document.createElement("div");
    bookStatus.classList.add('book-status');
    bookStatus.dataset.index = i;
    if (myLibrary[i].read) {
      div.style.backgroundColor = "var(--ink-color)";
      div.style.color = "var(--background-color)";
      bookStatus.classList.add('read');
      bookStatus.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3">
          <title>Mark Read</title><path d="M11,17.05V7.2Q9.98,6.6 8.83,6.3T6.5,6Q5.6,6 4.71,6.18T3,6.7v9.9q0.88-0.3 1.74-0.45T6.5,16q1.18,0 2.29,0.26T11,17.05ZM12,20q-1.2-0.95-2.6-1.48T6.5,18q-1.05,0-2.06,0.27T2.5,19.05q-0.52,0.27-1.01-0.03Q1,18.73 1,18.15V6.1Q1,5.82 1.14,5.57Q1.28,5.32 1.55,5.2Q2.7,4.6 3.95,4.3T6.5,4Q8.35,4 9.65,4.42t2.8,1.3q0.28,0.15 0.41,0.35T13,6.6V17.05q1.1-0.53 2.21-0.79T17.5,16q0.9,0 1.76,0.15T21,16.6V4.57q0.38,0.13 0.74,0.27T22.45,5.2q0.27,0.13 0.41,0.38T23,6.1V18.15q0,0.58-0.49,0.88q-0.49,0.3-1.01,0.03q-0.92-0.5-1.94-0.78T17.5,18q-1.5,0-2.9,0.52T12,20Zm3.5-6V3l3-1V13l-3,1ZM7,11.52Z"/>
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3">
          <title>Mark Unread</title><path d="M6,22q-1.25,0-2.13-0.88T3,19V5Q3,3.75 3.88,2.88T6,2H17V18H6q-0.42,0-0.71,0.29T5,19t0.29,0.71T6,20H19V4h2V22H6Zm3-6h6V4H9V16ZM7,16V4H6Q5.58,4 5.29,4.29T5,5V16.18q0.25-0.07 0.49-0.13T6,16H7ZM5,4V16.18V4Z"/>
        </svg>
        `;
    }
    else {
      bookStatus.classList.add('unread');
      bookStatus.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3">
          <title>Mark Unread</title><path d="M6,22q-1.25,0-2.13-0.88T3,19V5Q3,3.75 3.88,2.88T6,2H17V18H6q-0.42,0-0.71,0.29T5,19t0.29,0.71T6,20H19V4h2V22H6Zm3-6h6V4H9V16ZM7,16V4H6Q5.58,4 5.29,4.29T5,5V16.18q0.25-0.07 0.49-0.13T6,16H7ZM5,4V16.18V4Z"/>
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3">
          <title>Mark Read</title><path d="M11,17.05V7.2Q9.98,6.6 8.83,6.3T6.5,6Q5.6,6 4.71,6.18T3,6.7v9.9q0.88-0.3 1.74-0.45T6.5,16q1.18,0 2.29,0.26T11,17.05ZM12,20q-1.2-0.95-2.6-1.48T6.5,18q-1.05,0-2.06,0.27T2.5,19.05q-0.52,0.27-1.01-0.03Q1,18.73 1,18.15V6.1Q1,5.82 1.14,5.57Q1.28,5.32 1.55,5.2Q2.7,4.6 3.95,4.3T6.5,4Q8.35,4 9.65,4.42t2.8,1.3q0.28,0.15 0.41,0.35T13,6.6V17.05q1.1-0.53 2.21-0.79T17.5,16q0.9,0 1.76,0.15T21,16.6V4.57q0.38,0.13 0.74,0.27T22.45,5.2q0.27,0.13 0.41,0.38T23,6.1V18.15q0,0.58-0.49,0.88q-0.49,0.3-1.01,0.03q-0.92-0.5-1.94-0.78T17.5,18q-1.5,0-2.9,0.52T12,20Zm3.5-6V3l3-1V13l-3,1ZM7,11.52Z"/>
        </svg>
        `;
    }

    actions.appendChild(bookStatus);
    actions.appendChild(removeAction);
    div.appendChild(actions);

    container.appendChild(div);
  })
}

function clearDisplay() {
  container.querySelectorAll(".book-list").forEach((el) => el.remove());
}

const container = document.querySelector('.book-display');
const myLibrary = [];

addBook("The Phantom Tollbooth", "Norton Juster", 256, true);
addBook("Atomic Habits", "James Clear", 306, false);

const dialog = document.querySelector("dialog");
const openButton = document.querySelector(".add-button");
const closeButton = document.querySelector(".close-button")

openButton.addEventListener("click", () => {
  dialog.showModal();
})

closeButton.addEventListener("click", () => {
  dialog.close();
})

const form = document.querySelector("form");
const f_title = document.getElementById("title");
const f_author = document.getElementById("author");
const f_pages = document.getElementById("pages");
const f_read = document.getElementById("read-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  clearDisplay();
  addBook(f_title.value, f_author.value, f_pages.value, f_read.checked);
  displayBooks();
  f_title.value = "";
  f_author.value = "";
  f_pages.value = "";
  f_read.checked = false;
  dialog.close();
})

displayBooks();

container.addEventListener("click", (event) => {
  const button = event.target.closest(".book-remove");
  const status = event.target.closest(".book-status");

  if (button) {
    myLibrary.splice(Number(button.dataset.index), 1);
    clearDisplay();
    displayBooks();
  }
  else if (status) {
    myLibrary[Number(status.dataset.index)].toggleStatus();
    clearDisplay();
    displayBooks();
  }
  else {
    return;
  }
})

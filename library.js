const myLibrary = [];

function Book(title, author, pages, isRead) {
    this.title  = title;
    this.author = author;
    this.pages  = pages;
    this.isRead = isRead;
    this.id     = crypto.randomUUID();

    this.info = function() {
        return `${this.title} by ${this.author}, ${this.pages} pages, ${isRead ? "has been read" : "not read yet"}`;
    }

    this.display = function() {
        console.table(this);
    }
}

function addBookToLibrary(title, author, pages, isRead, library) {
    library.push(new Book(title, author, pages, isRead));
}

function displayLibrary(library) {
    for (const book of library)
        book.display();
}

addBookToLibrary("Not Me", "Mark", 100, true, myLibrary);
addBookToLibrary("Money Making", "John", 22, false, myLibrary);
addBookToLibrary("C The Programming Language", "Linus", 1044, false, myLibrary);
addBookToLibrary("Zekula Land", "Lionel", 377, true, myLibrary);

displayLibrary(myLibrary);

function displayBookCard(book) {
    const body      = document.querySelector("body");
    const card      = document.createElement("div");
    const title     = document.createElement("span");
    const author    = document.createElement("span");
    const pages     = document.createElement("span");
    const read      = document.createElement("span");

    card.setAttribute("class", "card");

    title.textContent   = "Title : "    + book.title;
    author.textContent  = "Author : "   + book.author;
    pages.textContent   = "Pages : "    + book.pages;
    read.textContent    = "Read : "     + (book.isRead ? "Yes" : "No");

    card.appendChild(title);
    card.appendChild(author);
    card.appendChild(pages);
    card.appendChild(read);

    body.appendChild(card);
}

for (const book of myLibrary)
    displayBookCard(book);


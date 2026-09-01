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
    const newBook = new Book(title, author, pages, isRead);

    library.push(newBook);
    return (newBook);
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
    const container = document.querySelector(".cards-container");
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

    container.appendChild(card);
    document.body.appendChild(container);
}

for (const book of myLibrary)
    displayBookCard(book);



function createAddBookForm() {
    const dialog = document.createElement("dialog");
    const form   = document.createElement("form");

    const titleLabel = document.createElement("label");
    const titleInput = document.createElement("input");

    const authorLabel = document.createElement("label");
    const authorInput = document.createElement("input");

    const pagesLabel = document.createElement("label");
    const pagesInput = document.createElement("input");

    const readLabel = document.createElement("label");
    const readInput = document.createElement("input");

    const submitBtn = document.createElement("button");

    titleLabel.setAttribute("for", "title");
    titleInput.setAttribute("id", "title");
    titleInput.setAttribute("type", "text");

    authorLabel.setAttribute("for", "author");
    authorInput.setAttribute("id", "author");
    authorInput.setAttribute("type", "text");

    pagesLabel.setAttribute("for", "pages");
    pagesInput.setAttribute("id", "pages");
    pagesInput.setAttribute("type", "number");

    readLabel.setAttribute("for", "read-status");
    readInput.setAttribute("id", "read-status");
    readInput.setAttribute("type", "checkbox");

    submitBtn.setAttribute("type", "submit");
    submitBtn.setAttribute("class", "closeDialog");

    titleLabel.textContent  = "Title";
    authorLabel.textContent = "Author";
    pagesLabel.textContent  = "Pages";
    readLabel.textContent   = "Read";
    submitBtn.textContent   = "Submit";

    form.addEventListener("submit", (event) => { 
        event.preventDefault();

        displayBookCard(addBookToLibrary(titleInput.value, authorInput.value, Number(pagesInput.value), readInput.checked, myLibrary));
    });

    form.append(
        titleLabel,
        titleInput,
        authorLabel,
        authorInput,
        pagesLabel,
        pagesInput,
        readLabel,
        readInput,
        submitBtn
    );

    dialog.appendChild(form);
    document.body.appendChild(dialog);

    return (dialog);
}

function showButton(dialog) {
    const showButton = document.querySelector(".add-book");

    showButton.addEventListener("click", () => dialog.showModal());
}

function closeButton(dialog) {
    const closeButton = document.querySelector(".closeDialog");

    closeButton.addEventListener("click", () => dialog.close());
}

function displayAddBookForm() {
    const dialog = createAddBookForm();

    showButton(dialog);
    closeButton(dialog);
}

displayAddBookForm();

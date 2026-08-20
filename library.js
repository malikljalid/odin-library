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
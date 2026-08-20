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
}

function addBookToLibrary(title, author, pages, isRead, library) {
    library.push(new Book(title, author, pages, isRead));
}

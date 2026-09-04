function Book(title, author, pages, isRead) {
    this.title  = title;
    this.author = author;
    this.pages  = pages;
    this.isRead = isRead;
    this.id     = crypto.randomUUID();

    this.getCardForDOM = function() {
        // const container = document.querySelector(".cards-container");
        const card      = document.createElement("div");
        const title     = document.createElement("span");
        const author    = document.createElement("span");
        const pages     = document.createElement("span");
        const read      = document.createElement("span");
        const remove    = document.createElement("button");  // <---- SOLUTION !!! : write single event hundler just here ONCE, IMAAAGINE

        card.setAttribute("class", "card");
        card.setAttribute("data-book-id", this.id);

        remove.classList.add("remove-book");

        title.textContent   = "Title : "    + this.title;
        author.textContent  = "Author : "   + this.author;
        pages.textContent   = "Pages : "    + this.pages;
        read.textContent    = "Read : "     + (this.isRead ? "Yes" : "No");
        remove.textContent  = "Remove";

        // remove.addEventListener("click", () => {
        //         // this.library.removeBook(card.dataset.bookId);
        //         card.remove();
        // });

        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(pages);
        card.appendChild(read);
        card.appendChild(remove);

        // container.appendChild(card);
        // document.body.appendChild(container);
        return (card);
    }
}

function Library() {
    this.books = [];

    this.lastBook = function () { return this.books[this.books.length - 1]; };

    this.addNewBook = function(book) {
        const newBook = new Book(book.title, book.author, book.pages, book.isRead);

        this.books.push(newBook);
        return (newBook);
    }

    this.removeBook = function(bookId) {
        this.books.splice(this.books.indexOf(bookId), 1);
    }

    // this.display = function() {
    //     for (const book of this.books)
    //         book.display();
    // }
}

function Page() {
    this.library    = new Library();                                    // backend
    this.container  = document.querySelector(".cards-container");       // frontend
    this.removeBtns = function() { return document.querySelectorAll(".remove-book") };
    this.dialogBtn  = document.querySelector(".add-book");
    this.body       = document.querySelector("body");

    this.createAddingBookForm = function() {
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
        submitBtn.setAttribute("class", "close-dialog");

        titleLabel.textContent  = "Title";
        authorLabel.textContent = "Author";
        pagesLabel.textContent  = "Pages";
        readLabel.textContent   = "Read";
        submitBtn.textContent   = "Submit";

        form.addEventListener("submit", (event) => { 
            event.preventDefault();

            const book = new Book(titleInput.value, authorInput.value, Number(pagesInput.value), readInput.checked);
            const card = book.getCardForDOM();
            this.library.addNewBook(book);
            this.container.appendChild(card);

            const remove = card.querySelector(".remove-book");
            remove.addEventListener("click", () => { this.library.removeBook(book.id); card.remove(); });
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
        this.body.appendChild(dialog);

        return (dialog);
    }

    this.form = this.createAddingBookForm();

    this.showAddingBookForm = function() {
        // const showButton = document.querySelector(".add-book");

        this.dialogBtn.addEventListener("click", () => this.form.showModal());
    }

    this.closeAddingBookForm = function() {
        const closeButton = document.querySelector(".close-dialog");

        closeButton.addEventListener("click", () => this.form.close());
    }

    // this.removeBook = function () {
    //     this.removeBtns().forEach((button) => {
    //         console.log("HEEEEEEELO");
    //         button.addEventListener("click", () => {
    //             const card      = button.parentElement;

    //             this.library.removeBook(card.dataset.bookId);
    //             card.remove();
    //         });
    //     });
    // }

    this.displayForm = function() {
        this.showAddingBookForm(this.form);
        this.closeAddingBookForm(this.form);
        // this.removeBook();
    }

    this.displayPage = function() {
        this.body.appendChild(this.container);
    }
}

const page = new Page();

page.library.addNewBook(new Book("Not Me", "Mark", 100, true));
page.library.addNewBook(new Book("Money Making", "John", 22, false));
page.library.addNewBook(new Book("C The Programming Language", "Linus", 1044, false));
page.library.addNewBook(new Book("Zekula Land", "Lionel", 377, true));

// page.library.display();
for (const book of page.library.books)
    page.container.appendChild(book.getCardForDOM());

// while(true)
    page.displayForm();

// page.displayPage();
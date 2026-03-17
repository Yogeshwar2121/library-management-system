// Initial "Database"
let library = [
    { title: "Python Crash Course", author: "Eric Matthes", status: "Available" },
    { title: "Clean Code", author: "Robert C. Martin", status: "Issued" },
    { title: "The Pragmatic Programmer", author: "Andrew Hunt", status: "Available" }
];

const grid = document.getElementById('book-grid');
const totalLabel = document.getElementById('total-count');

function renderBooks() {
    grid.innerHTML = "";
    totalLabel.innerText = library.length;

    library.forEach((book, index) => {
        const isAvailable = book.status === "Available";
        grid.innerHTML += `
            <div class="book-card">
                <span class="status-tag ${isAvailable ? 'available' : 'issued'}">${book.status}</span>
                <h4>${book.title}</h4>
                <p>by ${book.author}</p>
                <button class="btn-action" onclick="toggleStatus(${index})">
                    ${isAvailable ? 'Issue Book' : 'Return Book'}
                </button>
            </div>
        `;
    });
}

function addNewBook() {
    const title = document.getElementById('bookTitle').value;
    const author = document.getElementById('bookAuthor').value;

    if (title && author) {
        library.push({ title, author, status: "Available" });
        document.getElementById('bookTitle').value = "";
        document.getElementById('bookAuthor').value = "";
        renderBooks();
    } else {
        alert("Please fill in all fields");
    }
}

function toggleStatus(index) {
    library[index].status = library[index].status === "Available" ? "Issued" : "Available";
    renderBooks();
}

// Initial display
renderBooks();
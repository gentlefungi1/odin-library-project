
let firstSection = document.querySelector("#first-section");
let addBook = document.querySelector("#add-button")
let submitButton = document.querySelector("#submit-button");

addBook.addEventListener("click", (event) => {
  firstSection.style.display = "block";
});


const myLibrary = [];

function Book(title, author, pages, read) {
  // the constructor...

  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}


function displayBook (book){
  const secondSection = document.querySelector("#second-section");

  const card = document.createElement("div");
  card.classList.add("book-card");

  const title = document.createElement("h2");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.textContent = `Author: ${book.author}`;

  const pages = document.createElement("p");
  pages.textContent = `Pages: ${book.pages}`;

  const read = document.createElement("p");
  read.textContent = book.read ? "Read" : "Not read";
  
  card.appendChild(title);
  card.appendChild(author);
  card.appendChild(pages);
  card.appendChild(read);

  secondSection.appendChild(card);

}


function addBookToLibrary(title, author, pages, read) {
  // take params, create a book then store it in the array
  const book = new Book(title, author, pages, read);

  myLibrary.push(book);

  displayBook(book);
}


document.querySelector("#book-form").addEventListener("submit", function(event){
  event.preventDefault();


  let title = document.querySelector("#title").value;
  let author = document.querySelector("#author").value;
  let pages = document.querySelector("#pages").value;
  let read = document.querySelector("#read").checked;

  addBookToLibrary(title, author, pages, read);

  event.target.reset();

} );


// submitButton.addEventListener("submit", (event) => {

// });
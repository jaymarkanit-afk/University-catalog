const booksData = [
  {
    Image: "books/b8e600fc7fc5e649ae52961d9754bc64.jpg",
    ratings: "ratings/rating-50.png",
    bookName: "Can't Hurt Me",
    bookAuthor: "David Goggins",
  },

  {
    Image: "books/585b7c659a39c565051a521552cd58e4.jpg",
    ratings: "ratings/rating-45.png",
    bookName: "The Subtle Art of Not Giving a F*ck",
    bookAuthor: "Mark Manson",
  },

  {
    Image: "books/3ba2a7f5b585be7ddf1b706c4f6abff2.jpg",
    ratings: "ratings/rating-35.png",
    bookName: "Make Your Bed",
    bookAuthor: "William H. McRaven",
  },

  {
    Image: "books/585b7c659a39c565051a521552cd58e4.jpg",
    ratings: "ratings/rating-45.png",
    bookName: "The Subtle Art of Not Giving a F*ck",
    bookAuthor: "Mark Manson",
  },

  {
    Image: "books/3ba2a7f5b585be7ddf1b706c4f6abff2.jpg",
    ratings: "ratings/rating-35.png",
    bookName: "Make Your Bed",
    bookAuthor: "William H. McRaven",
  },

  {
    Image: "books/585b7c659a39c565051a521552cd58e4.jpg",
    ratings: "ratings/rating-45.png",
    bookName: "The Subtle Art of Not Giving a F*ck",
    bookAuthor: "Mark Manson",
  },

  {
    Image: "books/b8e600fc7fc5e649ae52961d9754bc64.jpg",
    ratings: "ratings/rating-50.png",
    bookName: "Can't Hurt Me",
    bookAuthor: "David Goggins",
  },
];

function searchBook(searchBook) {
  const cleanInput = searchBook.replace(/[^a-z0-9 ]/gi, "");

  return booksData.filter((book) => {
    const cleanName = book.bookName.toLowerCase().replace(/[^a-z0-9 ]/gi, "");
    const cleanAuthor = book.bookAuthor
      .toLowerCase()
      .replace(/[^a-z0-9 ]/gi, "");

    return cleanName.includes(cleanInput) || cleanAuthor.includes(cleanInput);
  });
}

function renderBooks(bookList) {
  let bookHtml = "";

  bookList.forEach((books) => {
    bookHtml += `
        <div class="grid-container js-grid-container">
        <div>
            <img
              class="book-image"
              src="${books.Image}"
            />
          </div>
          <div class="book-info">
            <img class="ratings" src="${books.ratings}" />
            <p class="book-name">${books.bookName}</p>
            <p class="book-author">${books.bookAuthor}</p>
            <button class="book-more-info">See More</button>
          </div>
        </div>`;
  });

  document.querySelector(".main-grid").innerHTML = bookHtml;
}

renderBooks(booksData);

const searchBar = document.querySelector(".js-searchbar");
const searchButton = document.querySelector(".js-search-button");
const noBooksDiv = document.querySelector(".js-no-books");

searchButton.addEventListener("click", (event) => {
  const searchResults = searchBook(searchBar.value);

  if (searchResults.length === 0) {
    noBooksDiv.classList.add("active");
  } else {
    noBooksDiv.classList.remove("active");
  }
  renderBooks(searchResults);

  searchBar.value = "";
});

searchBar.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const searchResults = searchBook(event.target.value);

    if (searchResults.length === 0) {
      noBooksDiv.classList.add("active");
    } else {
      noBooksDiv.classList.remove("active");
    }
    renderBooks(searchResults);

    event.target.value = "";
  }
});

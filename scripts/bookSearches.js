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
    moreBookInformation();
    event.target.value = "";
  }
});

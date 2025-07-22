function moreBookInformation() {
  const seeMoreInfo = document.querySelectorAll(".js-book-more-info");
  const moreInfoDiv = document.querySelector(".more-info-sidebar");
  const removeDiv = document.querySelector(".remove-div");
  const bookInfoContainer = document.querySelector(".js-book-information");
  seeMoreInfo.forEach((buttons) => {
    buttons.addEventListener("click", () => {
      moreInfoDiv.classList.add("active");
      removeDiv.addEventListener("click", () => {
        moreInfoDiv.classList.remove("active");
      });

      const clickedIsbn = buttons.dataset.bookIsbn;
      const findBook = booksData.find((item) => item.isbn === clickedIsbn);

      if (findBook) {
        bookIsbn = findBook.isbn;
        bookImage = findBook.Image;
        bookName = findBook.bookName;
        bookAuthor = findBook.bookAuthor;
        bookLocation = findBook.Location;
        bookShelves = findBook.Shelves;
        bookDescription = findBook.Description;
      }

      let rightSideBarHtml = "";
      rightSideBarHtml = `
      <img src="${bookImage}" />
        <p class="book-Name js-book-Name">${bookName}</p>
        <p class="book-Author js-book-Author">${bookAuthor}</p>
        <p class="location">Located: ${bookLocation} | Shelves: ${bookShelves}</p>
        <p class="description">${bookDescription}</p>
        <button class="borrow-button">Borrow book</button>
      </div>`;
      bookInfoContainer.innerHTML = rightSideBarHtml;
    });
  });
}

moreBookInformation();

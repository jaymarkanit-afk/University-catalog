function afterSearch(){
  const seeMoreInfo = document.querySelectorAll(".js-book-more-info");
  const moreInfoDiv = document.querySelector(".more-info-sidebar");
  const removeDiv = document.querySelector(".remove-div");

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
      }

      document.querySelector(".js-book-Name").innerHTML = `${bookName}`;
    });
  });

}

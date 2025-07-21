const seeMoreInfo = document.querySelectorAll(".js-book-more-info");
const moreInfoDiv = document.querySelector(".more-info-sidebar");
const removeDiv = document.querySelector(".remove-div");

seeMoreInfo.forEach((buttons) => {
  buttons.addEventListener("click", () => {
    moreInfoDiv.classList.add("active");
    removeDiv.addEventListener("click", () => {
      moreInfoDiv.classList.remove("active");
    });
  });
});
